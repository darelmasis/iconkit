import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HourglassClockIcon } from "iconkit/icons/HourglassClockIcon";
import { HourglassIcon } from "iconkit/icons/HourglassIcon";
import { HouseBuildingIcon } from "iconkit/icons/HouseBuildingIcon";
import { HouseChimneyBlankIcon } from "iconkit/icons/HouseChimneyBlankIcon";
import { HouseChimneyCrackIcon } from "iconkit/icons/HouseChimneyCrackIcon";
import { HouseChimneyHeartIcon } from "iconkit/icons/HouseChimneyHeartIcon";
import { HouseChimneyUserIcon } from "iconkit/icons/HouseChimneyUserIcon";
import { HouseChimneyWindowIcon } from "iconkit/icons/HouseChimneyWindowIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HourglassClockIcon": HourglassClockIcon,
  "HourglassIcon": HourglassIcon,
  "HouseBuildingIcon": HouseBuildingIcon,
  "HouseChimneyBlankIcon": HouseChimneyBlankIcon,
  "HouseChimneyCrackIcon": HouseChimneyCrackIcon,
  "HouseChimneyHeartIcon": HouseChimneyHeartIcon,
  "HouseChimneyUserIcon": HouseChimneyUserIcon,
  "HouseChimneyWindowIcon": HouseChimneyWindowIcon,
};
