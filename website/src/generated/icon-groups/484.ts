import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ThumbsUpIcon } from "iconkit/icons/ThumbsUpIcon";
import { ThumbtackAngleIcon } from "iconkit/icons/ThumbtackAngleIcon";
import { ThumbtackAngleSlashIcon } from "iconkit/icons/ThumbtackAngleSlashIcon";
import { TickIcon } from "iconkit/icons/TickIcon";
import { TicketAirlineIcon } from "iconkit/icons/TicketAirlineIcon";
import { TicketAltIcon } from "iconkit/icons/TicketAltIcon";
import { TicketIcon } from "iconkit/icons/TicketIcon";
import { TicketPerforatedIcon } from "iconkit/icons/TicketPerforatedIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ThumbsUpIcon": ThumbsUpIcon,
  "ThumbtackAngleIcon": ThumbtackAngleIcon,
  "ThumbtackAngleSlashIcon": ThumbtackAngleSlashIcon,
  "TickIcon": TickIcon,
  "TicketAirlineIcon": TicketAirlineIcon,
  "TicketAltIcon": TicketAltIcon,
  "TicketIcon": TicketIcon,
  "TicketPerforatedIcon": TicketPerforatedIcon,
};
