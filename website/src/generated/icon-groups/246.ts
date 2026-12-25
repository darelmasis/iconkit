import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GlassHalfIcon } from "iconkit/icons/GlassHalfIcon";
import { GlassIcon } from "iconkit/icons/GlassIcon";
import { GlassMartiniAltIcon } from "iconkit/icons/GlassMartiniAltIcon";
import { GlassMartiniIcon } from "iconkit/icons/GlassMartiniIcon";
import { GlassWaterDropletIcon } from "iconkit/icons/GlassWaterDropletIcon";
import { GlassWaterIcon } from "iconkit/icons/GlassWaterIcon";
import { GlassWhiskeyIcon } from "iconkit/icons/GlassWhiskeyIcon";
import { GlassWhiskeyRocksIcon } from "iconkit/icons/GlassWhiskeyRocksIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GlassHalfIcon": GlassHalfIcon,
  "GlassIcon": GlassIcon,
  "GlassMartiniAltIcon": GlassMartiniAltIcon,
  "GlassMartiniIcon": GlassMartiniIcon,
  "GlassWaterDropletIcon": GlassWaterDropletIcon,
  "GlassWaterIcon": GlassWaterIcon,
  "GlassWhiskeyIcon": GlassWhiskeyIcon,
  "GlassWhiskeyRocksIcon": GlassWhiskeyRocksIcon,
};
