import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HorseHeadIcon } from "iconkit/icons/HorseHeadIcon";
import { HorseIcon } from "iconkit/icons/HorseIcon";
import { HorseSaddleIcon } from "iconkit/icons/HorseSaddleIcon";
import { HorseshoeIcon } from "iconkit/icons/HorseshoeIcon";
import { HoseIcon } from "iconkit/icons/HoseIcon";
import { HoseReelIcon } from "iconkit/icons/HoseReelIcon";
import { HospitalIcon } from "iconkit/icons/HospitalIcon";
import { HospitalUserIcon } from "iconkit/icons/HospitalUserIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HorseHeadIcon": HorseHeadIcon,
  "HorseIcon": HorseIcon,
  "HorseSaddleIcon": HorseSaddleIcon,
  "HorseshoeIcon": HorseshoeIcon,
  "HoseIcon": HoseIcon,
  "HoseReelIcon": HoseReelIcon,
  "HospitalIcon": HospitalIcon,
  "HospitalUserIcon": HospitalUserIcon,
};
