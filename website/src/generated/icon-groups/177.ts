import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DisplayIcon } from "iconkit/icons/DisplayIcon";
import { DisqusIcon } from "iconkit/icons/DisqusIcon";
import { DistributeSpacingHorizontalIcon } from "iconkit/icons/DistributeSpacingHorizontalIcon";
import { DistributeSpacingVerticalIcon } from "iconkit/icons/DistributeSpacingVerticalIcon";
import { DivideIcon } from "iconkit/icons/DivideIcon";
import { DizzyIcon } from "iconkit/icons/DizzyIcon";
import { DnaIcon } from "iconkit/icons/DnaIcon";
import { DoNotEnterIcon } from "iconkit/icons/DoNotEnterIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DisplayIcon": DisplayIcon,
  "DisqusIcon": DisqusIcon,
  "DistributeSpacingHorizontalIcon": DistributeSpacingHorizontalIcon,
  "DistributeSpacingVerticalIcon": DistributeSpacingVerticalIcon,
  "DivideIcon": DivideIcon,
  "DizzyIcon": DizzyIcon,
  "DnaIcon": DnaIcon,
  "DoNotEnterIcon": DoNotEnterIcon,
};
