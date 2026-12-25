import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HouseCircleCheckIcon } from "iconkit/icons/HouseCircleCheckIcon";
import { HouseCircleExclamationIcon } from "iconkit/icons/HouseCircleExclamationIcon";
import { HouseCircleXmarkIcon } from "iconkit/icons/HouseCircleXmarkIcon";
import { HouseCrackIcon } from "iconkit/icons/HouseCrackIcon";
import { HouseDayIcon } from "iconkit/icons/HouseDayIcon";
import { HouseFireIcon } from "iconkit/icons/HouseFireIcon";
import { HouseFlagIcon } from "iconkit/icons/HouseFlagIcon";
import { HouseFloodIcon } from "iconkit/icons/HouseFloodIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HouseCircleCheckIcon": HouseCircleCheckIcon,
  "HouseCircleExclamationIcon": HouseCircleExclamationIcon,
  "HouseCircleXmarkIcon": HouseCircleXmarkIcon,
  "HouseCrackIcon": HouseCrackIcon,
  "HouseDayIcon": HouseDayIcon,
  "HouseFireIcon": HouseFireIcon,
  "HouseFlagIcon": HouseFlagIcon,
  "HouseFloodIcon": HouseFloodIcon,
};
