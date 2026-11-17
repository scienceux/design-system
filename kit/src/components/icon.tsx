import * as React from "react";
import {
  Code,
  Eye,
  FileText,
  FlaskConical,
  Folder,
  Globe,
  GraduationCap,
  MessageCircleMore,
  Microscope,
  Palette,
  PenLine,
  Presentation,
  Target,
} from "lucide-react";

/**
 * Content modules name their icon as a string so they stay free of JSX and
 * can be imported by tests or a future CMS. This is the one place that maps
 * those names onto real components.
 */
const ICONS = {
  message: MessageCircleMore,
  flask: FlaskConical,
  code: Code,
  presentation: Presentation,
  eye: Eye,
  target: Target,
  file: FileText,
  folder: Folder,
  graduation: GraduationCap,
  globe: Globe,
  designer: Palette,
  developer: Code,
  scientist: Microscope,
  writer: PenLine,
} as const;

export type IconKey = keyof typeof ICONS;

export function Icon({
  name,
  className,
}: {
  name: IconKey;
  className?: string;
}) {
  const Component = ICONS[name];
  return <Component className={className} aria-hidden="true" />;
}
