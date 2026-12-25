import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DiceD8Icon } from "iconkit/icons/DiceD8Icon";
import { DiceFiveIcon } from "iconkit/icons/DiceFiveIcon";
import { DiceFourIcon } from "iconkit/icons/DiceFourIcon";
import { DiceIcon } from "iconkit/icons/DiceIcon";
import { DiceOneIcon } from "iconkit/icons/DiceOneIcon";
import { DiceSixIcon } from "iconkit/icons/DiceSixIcon";
import { DiceThreeIcon } from "iconkit/icons/DiceThreeIcon";
import { DiceTwoIcon } from "iconkit/icons/DiceTwoIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DiceD8Icon": DiceD8Icon,
  "DiceFiveIcon": DiceFiveIcon,
  "DiceFourIcon": DiceFourIcon,
  "DiceIcon": DiceIcon,
  "DiceOneIcon": DiceOneIcon,
  "DiceSixIcon": DiceSixIcon,
  "DiceThreeIcon": DiceThreeIcon,
  "DiceTwoIcon": DiceTwoIcon,
};
