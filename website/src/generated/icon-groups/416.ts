import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SealExclamationIcon } from "iconkit/icons/SealExclamationIcon";
import { SealIcon } from "iconkit/icons/SealIcon";
import { SealQuestionIcon } from "iconkit/icons/SealQuestionIcon";
import { SearchenginIcon } from "iconkit/icons/SearchenginIcon";
import { SeatAirlineIcon } from "iconkit/icons/SeatAirlineIcon";
import { SeatAirlineWindowIcon } from "iconkit/icons/SeatAirlineWindowIcon";
import { SeatIcon } from "iconkit/icons/SeatIcon";
import { SeatsIcon } from "iconkit/icons/SeatsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SealExclamationIcon": SealExclamationIcon,
  "SealIcon": SealIcon,
  "SealQuestionIcon": SealQuestionIcon,
  "SearchenginIcon": SearchenginIcon,
  "SeatAirlineIcon": SeatAirlineIcon,
  "SeatAirlineWindowIcon": SeatAirlineWindowIcon,
  "SeatIcon": SeatIcon,
  "SeatsIcon": SeatsIcon,
};
