import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HouseFloodWaterCircleArrowRightIcon } from "iconkit/icons/HouseFloodWaterCircleArrowRightIcon";
import { HouseFloodWaterIcon } from "iconkit/icons/HouseFloodWaterIcon";
import { HouseLaptopIcon } from "iconkit/icons/HouseLaptopIcon";
import { HouseLeaveIcon } from "iconkit/icons/HouseLeaveIcon";
import { HouseLockIcon } from "iconkit/icons/HouseLockIcon";
import { HouseMedicalCircleCheckIcon } from "iconkit/icons/HouseMedicalCircleCheckIcon";
import { HouseMedicalCircleExclamationIcon } from "iconkit/icons/HouseMedicalCircleExclamationIcon";
import { HouseMedicalCircleXmarkIcon } from "iconkit/icons/HouseMedicalCircleXmarkIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HouseFloodWaterCircleArrowRightIcon": HouseFloodWaterCircleArrowRightIcon,
  "HouseFloodWaterIcon": HouseFloodWaterIcon,
  "HouseLaptopIcon": HouseLaptopIcon,
  "HouseLeaveIcon": HouseLeaveIcon,
  "HouseLockIcon": HouseLockIcon,
  "HouseMedicalCircleCheckIcon": HouseMedicalCircleCheckIcon,
  "HouseMedicalCircleExclamationIcon": HouseMedicalCircleExclamationIcon,
  "HouseMedicalCircleXmarkIcon": HouseMedicalCircleXmarkIcon,
};
