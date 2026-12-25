import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TicketsAirlineIcon } from "iconkit/icons/TicketsAirlineIcon";
import { TicketsIcon } from "iconkit/icons/TicketsIcon";
import { TicketsPerforatedIcon } from "iconkit/icons/TicketsPerforatedIcon";
import { TicketsSimpleIcon } from "iconkit/icons/TicketsSimpleIcon";
import { TidalIcon } from "iconkit/icons/TidalIcon";
import { TiktokIcon } from "iconkit/icons/TiktokIcon";
import { TildeIcon } from "iconkit/icons/TildeIcon";
import { TimelineArrowIcon } from "iconkit/icons/TimelineArrowIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TicketsAirlineIcon": TicketsAirlineIcon,
  "TicketsIcon": TicketsIcon,
  "TicketsPerforatedIcon": TicketsPerforatedIcon,
  "TicketsSimpleIcon": TicketsSimpleIcon,
  "TidalIcon": TidalIcon,
  "TiktokIcon": TiktokIcon,
  "TildeIcon": TildeIcon,
  "TimelineArrowIcon": TimelineArrowIcon,
};
