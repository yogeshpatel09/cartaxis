import type { IconProps } from "@tabler/icons-react";

export interface IIconProps extends IconProps {
  name: keyof typeof import("@tabler/icons-react").icons;
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
}
