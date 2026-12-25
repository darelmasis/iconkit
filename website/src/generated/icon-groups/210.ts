import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FacebookSquareIcon } from "iconkit/icons/FacebookSquareIcon";
import { FalafelIcon } from "iconkit/icons/FalafelIcon";
import { FamilyDressIcon } from "iconkit/icons/FamilyDressIcon";
import { FamilyIcon } from "iconkit/icons/FamilyIcon";
import { FamilyPantsIcon } from "iconkit/icons/FamilyPantsIcon";
import { FanIcon } from "iconkit/icons/FanIcon";
import { FanTableIcon } from "iconkit/icons/FanTableIcon";
import { FantasyFlightGamesIcon } from "iconkit/icons/FantasyFlightGamesIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FacebookSquareIcon": FacebookSquareIcon,
  "FalafelIcon": FalafelIcon,
  "FamilyDressIcon": FamilyDressIcon,
  "FamilyIcon": FamilyIcon,
  "FamilyPantsIcon": FamilyPantsIcon,
  "FanIcon": FanIcon,
  "FanTableIcon": FanTableIcon,
  "FantasyFlightGamesIcon": FantasyFlightGamesIcon,
};
