import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SistrixIcon } from "iconkit/icons/SistrixIcon";
import { SitemapIcon } from "iconkit/icons/SitemapIcon";
import { SithIcon } from "iconkit/icons/SithIcon";
import { SitroxIcon } from "iconkit/icons/SitroxIcon";
import { SkeletonIcon } from "iconkit/icons/SkeletonIcon";
import { SkeletonRibsIcon } from "iconkit/icons/SkeletonRibsIcon";
import { SketchIcon } from "iconkit/icons/SketchIcon";
import { SkiBootIcon } from "iconkit/icons/SkiBootIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SistrixIcon": SistrixIcon,
  "SitemapIcon": SitemapIcon,
  "SithIcon": SithIcon,
  "SitroxIcon": SitroxIcon,
  "SkeletonIcon": SkeletonIcon,
  "SkeletonRibsIcon": SkeletonRibsIcon,
  "SketchIcon": SketchIcon,
  "SkiBootIcon": SkiBootIcon,
};
