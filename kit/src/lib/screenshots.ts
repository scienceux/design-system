import fs from "node:fs";
import path from "node:path";

/**
 * Build-time screenshot resolution.
 *
 * Two problems this solves, both of which bit us with the first batch of
 * screenshots:
 *
 * 1. **Extension drift.** Some screenshots arrive as .webp, some as .png.
 *    Hardcoding an extension in the content module means a re-export in a
 *    different format silently falls back to the placeholder. Callers name a
 *    screenshot without its extension and this finds whichever one is there.
 *
 * 2. **Unknown intrinsic size.** `next/image` needs either `fill` or an
 *    explicit width and height. Hardcoding dimensions means a replacement
 *    screenshot of a different shape gets stretched. Reading them from the
 *    file header keeps the aspect ratio honest whatever lands in the folder.
 *
 * Every page that uses this is statically prerendered, so this runs once at
 * build time, not per request.
 */

/**
 * Ordered by preference. SVG wins outright where it exists: logos are usually
 * vector, and a vector mark stays crisp at any size and in any theme.
 */
const EXTENSIONS = [".svg", ".webp", ".avif", ".png", ".jpg", ".jpeg"] as const;

export interface Screenshot {
  /** Public URL, e.g. "/work/betterposters.webp". */
  src: string;
  width: number;
  height: number;
}

function readPngSize(buffer: Buffer): Screenshot | null {
  // Signature, then IHDR: width and height are big-endian uint32 at 16 and 20.
  if (buffer.length < 24) return null;
  if (buffer.readUInt32BE(0) !== 0x89504e47) return null;
  return {
    src: "",
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

function readWebpSize(buffer: Buffer): Screenshot | null {
  if (buffer.length < 30) return null;
  if (buffer.toString("ascii", 0, 4) !== "RIFF") return null;
  if (buffer.toString("ascii", 8, 12) !== "WEBP") return null;

  const chunk = buffer.toString("ascii", 12, 16);

  if (chunk === "VP8X") {
    // Extended format: 24-bit little-endian, stored as (value - 1).
    return {
      src: "",
      width: buffer.readUIntLE(24, 3) + 1,
      height: buffer.readUIntLE(27, 3) + 1,
    };
  }

  if (chunk === "VP8 ") {
    // Lossy: 14-bit dimensions follow the 3-byte start code at offset 23.
    return {
      src: "",
      width: buffer.readUInt16LE(26) & 0x3fff,
      height: buffer.readUInt16LE(28) & 0x3fff,
    };
  }

  if (chunk === "VP8L") {
    // Lossless: 14 bits each, packed into the four bytes after the signature.
    const bits = buffer.readUInt32LE(21);
    return {
      src: "",
      width: (bits & 0x3fff) + 1,
      height: ((bits >> 14) & 0x3fff) + 1,
    };
  }

  return null;
}

function readJpegSize(buffer: Buffer): Screenshot | null {
  if (buffer.length < 4) return null;
  if (buffer.readUInt16BE(0) !== 0xffd8) return null;

  let offset = 2;
  while (offset + 9 < buffer.length) {
    if (buffer[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buffer[offset + 1];
    // SOF0-SOF15 carry the frame dimensions; DHT/DAC/RST markers do not.
    const isStartOfFrame =
      marker >= 0xc0 &&
      marker <= 0xcf &&
      marker !== 0xc4 &&
      marker !== 0xc8 &&
      marker !== 0xcc;

    if (isStartOfFrame) {
      return {
        src: "",
        height: buffer.readUInt16BE(offset + 5),
        width: buffer.readUInt16BE(offset + 7),
      };
    }
    offset += 2 + buffer.readUInt16BE(offset + 2);
  }
  return null;
}

/**
 * SVG has no binary header, so dimensions come from the markup.
 *
 * viewBox is preferred over width/height: it is the one that reliably
 * describes the aspect ratio, whereas width/height are often absent, set in
 * units we cannot resolve here (em, %), or overridden by CSS anyway. Only the
 * ratio matters to the callers — marks render at a fixed height, auto width.
 */
function readSvgSize(buffer: Buffer): Screenshot | null {
  // A logo's opening tag is always near the top; no need to read a huge file.
  const head = buffer.subarray(0, 4096).toString("utf8");

  const viewBox = head.match(
    /viewBox\s*=\s*["']\s*[-\d.]+[,\s]+[-\d.]+[,\s]+([\d.]+)[,\s]+([\d.]+)/i
  );
  if (viewBox) {
    const width = Number.parseFloat(viewBox[1]);
    const height = Number.parseFloat(viewBox[2]);
    if (width > 0 && height > 0) return { src: "", width, height };
  }

  const width = head.match(/width\s*=\s*["']([\d.]+)(px)?["']/i);
  const height = head.match(/height\s*=\s*["']([\d.]+)(px)?["']/i);
  if (width && height) {
    const w = Number.parseFloat(width[1]);
    const h = Number.parseFloat(height[1]);
    if (w > 0 && h > 0) return { src: "", width: w, height: h };
  }

  return null;
}

function readSize(buffer: Buffer, extension: string): Screenshot | null {
  if (extension === ".svg") return readSvgSize(buffer);
  if (extension === ".png") return readPngSize(buffer);
  if (extension === ".webp") return readWebpSize(buffer);
  if (extension === ".jpg" || extension === ".jpeg") return readJpegSize(buffer);
  // AVIF headers need a full ISOBMFF walk; not worth it until one shows up.
  return null;
}

/**
 * Finds a screenshot by base path and reads its intrinsic size.
 *
 * @param base Public path without an extension, e.g. "/work/betterposters".
 *   A path that already carries an extension is honoured as-is.
 * @returns null when no matching file exists or its header cannot be read —
 *   callers render their placeholder rather than a broken image.
 */
export function resolveScreenshot(base: string): Screenshot | null {
  if (!base.startsWith("/")) return null;
  // Reject traversal outright: these paths come from content modules, but a
  // path that escapes /public should never reach the filesystem regardless.
  if (base.includes("..")) return null;

  const publicDir = path.join(process.cwd(), "public");
  const known = EXTENSIONS.find((extension) => base.endsWith(extension));
  const candidates = known
    ? [base]
    : EXTENSIONS.map((extension) => `${base}${extension}`);

  for (const candidate of candidates) {
    const absolute = path.join(publicDir, candidate.slice(1));
    try {
      if (!fs.existsSync(absolute)) continue;
      const buffer = fs.readFileSync(absolute);
      const size = readSize(buffer, path.extname(candidate).toLowerCase());
      if (size && size.width > 0 && size.height > 0) {
        return { ...size, src: candidate };
      }
    } catch {
      // Unreadable file is the same as a missing one: fall through.
    }
  }

  return null;
}

/**
 * A screenshot that may have separate light and dark captures.
 *
 * Some assets only make sense on the ground they were shot against — the
 * Discord capture is of a dark UI with a soft glow around it, which reads as a
 * bright halo when placed on a light band. Supplying `<base>-light.*` and
 * `<base>-dark.*` lets each theme show the right one.
 *
 * Resolution per theme: the themed file if present, otherwise the plain base
 * file, otherwise null. So a single `<base>.png` keeps working unchanged, and
 * adding one themed variant later needs no code change.
 */
export interface ThemedScreenshot {
  light: Screenshot | null;
  dark: Screenshot | null;
  /** True when the two themes resolve to different files. */
  differs: boolean;
}

export function resolveThemedScreenshot(base: string): ThemedScreenshot {
  const plain = resolveScreenshot(base);
  const light = resolveScreenshot(`${base}-light`) ?? plain;
  const dark = resolveScreenshot(`${base}-dark`) ?? plain;
  return { light, dark, differs: light?.src !== dark?.src };
}
