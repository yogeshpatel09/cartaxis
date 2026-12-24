
import * as React from "react";
import { icons } from "@tabler/icons-react";
import type { IIconProps } from "../../interfaces/icons";

export type TablerIconName = keyof typeof icons;

const Icon: React.FC<IIconProps> = ({
  name,
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  className = "text-foreground transition-colors hover:text-primary",
}) => {
  const TablerIcon = icons[name];

  return (
    <TablerIcon
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      className={className}
    />
  );
};

export default Icon;
