import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { StarsIcon } from "iconkit/icons/StarsIcon";
import { StarshipFreighterIcon } from "iconkit/icons/StarshipFreighterIcon";
import { StarshipIcon } from "iconkit/icons/StarshipIcon";
import { StaylinkedIcon } from "iconkit/icons/StaylinkedIcon";
import { SteakIcon } from "iconkit/icons/SteakIcon";
import { SteamIcon } from "iconkit/icons/SteamIcon";
import { SteamSymbolIcon } from "iconkit/icons/SteamSymbolIcon";
import { SteeringWheelIcon } from "iconkit/icons/SteeringWheelIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "StarsIcon": StarsIcon,
  "StarshipFreighterIcon": StarshipFreighterIcon,
  "StarshipIcon": StarshipIcon,
  "StaylinkedIcon": StaylinkedIcon,
  "SteakIcon": SteakIcon,
  "SteamIcon": SteamIcon,
  "SteamSymbolIcon": SteamSymbolIcon,
  "SteeringWheelIcon": SteeringWheelIcon,
};
