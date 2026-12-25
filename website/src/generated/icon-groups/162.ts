import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CriticalRoleIcon } from "iconkit/icons/CriticalRoleIcon";
import { CroissantIcon } from "iconkit/icons/CroissantIcon";
import { CropAltIcon } from "iconkit/icons/CropAltIcon";
import { CropIcon } from "iconkit/icons/CropIcon";
import { CrossIcon } from "iconkit/icons/CrossIcon";
import { CrosshairsIcon } from "iconkit/icons/CrosshairsIcon";
import { CrosshairsSimpleIcon } from "iconkit/icons/CrosshairsSimpleIcon";
import { CrowIcon } from "iconkit/icons/CrowIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CriticalRoleIcon": CriticalRoleIcon,
  "CroissantIcon": CroissantIcon,
  "CropAltIcon": CropAltIcon,
  "CropIcon": CropIcon,
  "CrossIcon": CrossIcon,
  "CrosshairsIcon": CrosshairsIcon,
  "CrosshairsSimpleIcon": CrosshairsSimpleIcon,
  "CrowIcon": CrowIcon,
};
