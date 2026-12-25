import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MonumentIcon } from "iconkit/icons/MonumentIcon";
import { MoonCloudIcon } from "iconkit/icons/MoonCloudIcon";
import { MoonFirstQuarterIcon } from "iconkit/icons/MoonFirstQuarterIcon";
import { MoonFirstQuarterInverseIcon } from "iconkit/icons/MoonFirstQuarterInverseIcon";
import { MoonFullIcon } from "iconkit/icons/MoonFullIcon";
import { MoonFullInverseIcon } from "iconkit/icons/MoonFullInverseIcon";
import { MoonIcon } from "iconkit/icons/MoonIcon";
import { MoonStarIcon } from "iconkit/icons/MoonStarIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MonumentIcon": MonumentIcon,
  "MoonCloudIcon": MoonCloudIcon,
  "MoonFirstQuarterIcon": MoonFirstQuarterIcon,
  "MoonFirstQuarterInverseIcon": MoonFirstQuarterInverseIcon,
  "MoonFullIcon": MoonFullIcon,
  "MoonFullInverseIcon": MoonFullInverseIcon,
  "MoonIcon": MoonIcon,
  "MoonStarIcon": MoonStarIcon,
};
