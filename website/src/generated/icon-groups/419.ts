import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ShareAltIcon } from "iconkit/icons/ShareAltIcon";
import { ShareAltSquareIcon } from "iconkit/icons/ShareAltSquareIcon";
import { ShareFromSquareIcon } from "iconkit/icons/ShareFromSquareIcon";
import { SheepIcon } from "iconkit/icons/SheepIcon";
import { SheetPlasticIcon } from "iconkit/icons/SheetPlasticIcon";
import { ShelvesEmptyIcon } from "iconkit/icons/ShelvesEmptyIcon";
import { ShieldAltIcon } from "iconkit/icons/ShieldAltIcon";
import { ShieldCatIcon } from "iconkit/icons/ShieldCatIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ShareAltIcon": ShareAltIcon,
  "ShareAltSquareIcon": ShareAltSquareIcon,
  "ShareFromSquareIcon": ShareFromSquareIcon,
  "SheepIcon": SheepIcon,
  "SheetPlasticIcon": SheetPlasticIcon,
  "ShelvesEmptyIcon": ShelvesEmptyIcon,
  "ShieldAltIcon": ShieldAltIcon,
  "ShieldCatIcon": ShieldCatIcon,
};
