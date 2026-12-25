import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BorderLeftIcon } from "iconkit/icons/BorderLeftIcon";
import { BorderNoneIcon } from "iconkit/icons/BorderNoneIcon";
import { BorderOuterIcon } from "iconkit/icons/BorderOuterIcon";
import { BorderRightIcon } from "iconkit/icons/BorderRightIcon";
import { BorderStyleIcon } from "iconkit/icons/BorderStyleIcon";
import { BorderTopIcon } from "iconkit/icons/BorderTopIcon";
import { BoreHoleIcon } from "iconkit/icons/BoreHoleIcon";
import { BotsIcon } from "iconkit/icons/BotsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BorderLeftIcon": BorderLeftIcon,
  "BorderNoneIcon": BorderNoneIcon,
  "BorderOuterIcon": BorderOuterIcon,
  "BorderRightIcon": BorderRightIcon,
  "BorderStyleIcon": BorderStyleIcon,
  "BorderTopIcon": BorderTopIcon,
  "BoreHoleIcon": BoreHoleIcon,
  "BotsIcon": BotsIcon,
};
