import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BackwardStepIcon } from "iconkit/icons/BackwardStepIcon";
import { BaconIcon } from "iconkit/icons/BaconIcon";
import { BacteriaIcon } from "iconkit/icons/BacteriaIcon";
import { BacteriumIcon } from "iconkit/icons/BacteriumIcon";
import { BadgeCheckIcon } from "iconkit/icons/BadgeCheckIcon";
import { BadgeDollarIcon } from "iconkit/icons/BadgeDollarIcon";
import { BadgeIcon } from "iconkit/icons/BadgeIcon";
import { BadgePercentIcon } from "iconkit/icons/BadgePercentIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BackwardStepIcon": BackwardStepIcon,
  "BaconIcon": BaconIcon,
  "BacteriaIcon": BacteriaIcon,
  "BacteriumIcon": BacteriumIcon,
  "BadgeCheckIcon": BadgeCheckIcon,
  "BadgeDollarIcon": BadgeDollarIcon,
  "BadgeIcon": BadgeIcon,
  "BadgePercentIcon": BadgePercentIcon,
};
