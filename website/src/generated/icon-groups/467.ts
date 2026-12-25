import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SunriseIcon } from "iconkit/icons/SunriseIcon";
import { SunsetIcon } from "iconkit/icons/SunsetIcon";
import { SuperpowersIcon } from "iconkit/icons/SuperpowersIcon";
import { SuperscriptIcon } from "iconkit/icons/SuperscriptIcon";
import { SuppleIcon } from "iconkit/icons/SuppleIcon";
import { SupportnowIcon } from "iconkit/icons/SupportnowIcon";
import { SuseIcon } from "iconkit/icons/SuseIcon";
import { SvelteIcon } from "iconkit/icons/SvelteIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SunriseIcon": SunriseIcon,
  "SunsetIcon": SunsetIcon,
  "SuperpowersIcon": SuperpowersIcon,
  "SuperscriptIcon": SuperscriptIcon,
  "SuppleIcon": SuppleIcon,
  "SupportnowIcon": SupportnowIcon,
  "SuseIcon": SuseIcon,
  "SvelteIcon": SvelteIcon,
};
