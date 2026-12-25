import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GlassesAltIcon } from "iconkit/icons/GlassesAltIcon";
import { GlassesIcon } from "iconkit/icons/GlassesIcon";
import { GlideGIcon } from "iconkit/icons/GlideGIcon";
import { GlideIcon } from "iconkit/icons/GlideIcon";
import { GlobaleaksIcon } from "iconkit/icons/GlobaleaksIcon";
import { GlobeIcon } from "iconkit/icons/GlobeIcon";
import { GlobePointerIcon } from "iconkit/icons/GlobePointerIcon";
import { GlobeSnowIcon } from "iconkit/icons/GlobeSnowIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GlassesAltIcon": GlassesAltIcon,
  "GlassesIcon": GlassesIcon,
  "GlideGIcon": GlideGIcon,
  "GlideIcon": GlideIcon,
  "GlobaleaksIcon": GlobaleaksIcon,
  "GlobeIcon": GlobeIcon,
  "GlobePointerIcon": GlobePointerIcon,
  "GlobeSnowIcon": GlobeSnowIcon,
};
