import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DollyIcon } from "iconkit/icons/DollyIcon";
import { DolphinIcon } from "iconkit/icons/DolphinIcon";
import { DongSignIcon } from "iconkit/icons/DongSignIcon";
import { DonutIcon } from "iconkit/icons/DonutIcon";
import { DoorClosedIcon } from "iconkit/icons/DoorClosedIcon";
import { DoorOpenIcon } from "iconkit/icons/DoorOpenIcon";
import { DotIcon } from "iconkit/icons/DotIcon";
import { DoveIcon } from "iconkit/icons/DoveIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DollyIcon": DollyIcon,
  "DolphinIcon": DolphinIcon,
  "DongSignIcon": DongSignIcon,
  "DonutIcon": DonutIcon,
  "DoorClosedIcon": DoorClosedIcon,
  "DoorOpenIcon": DoorOpenIcon,
  "DotIcon": DotIcon,
  "DoveIcon": DoveIcon,
};
