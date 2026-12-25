import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MagicIcon } from "iconkit/icons/MagicIcon";
import { MagicWandSparklesIcon } from "iconkit/icons/MagicWandSparklesIcon";
import { MagnetIcon } from "iconkit/icons/MagnetIcon";
import { MagnifyingGlassArrowRightIcon } from "iconkit/icons/MagnifyingGlassArrowRightIcon";
import { MagnifyingGlassArrowsRotateIcon } from "iconkit/icons/MagnifyingGlassArrowsRotateIcon";
import { MagnifyingGlassChartIcon } from "iconkit/icons/MagnifyingGlassChartIcon";
import { MagnifyingGlassDollarIcon } from "iconkit/icons/MagnifyingGlassDollarIcon";
import { MagnifyingGlassIcon } from "iconkit/icons/MagnifyingGlassIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MagicIcon": MagicIcon,
  "MagicWandSparklesIcon": MagicWandSparklesIcon,
  "MagnetIcon": MagnetIcon,
  "MagnifyingGlassArrowRightIcon": MagnifyingGlassArrowRightIcon,
  "MagnifyingGlassArrowsRotateIcon": MagnifyingGlassArrowsRotateIcon,
  "MagnifyingGlassChartIcon": MagnifyingGlassChartIcon,
  "MagnifyingGlassDollarIcon": MagnifyingGlassDollarIcon,
  "MagnifyingGlassIcon": MagnifyingGlassIcon,
};
