import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LobsterIcon } from "iconkit/icons/LobsterIcon";
import { LocationArrowIcon } from "iconkit/icons/LocationArrowIcon";
import { LocationArrowSlashIcon } from "iconkit/icons/LocationArrowSlashIcon";
import { LocationArrowUpIcon } from "iconkit/icons/LocationArrowUpIcon";
import { LocationCheckIcon } from "iconkit/icons/LocationCheckIcon";
import { LocationCrosshairsSlashIcon } from "iconkit/icons/LocationCrosshairsSlashIcon";
import { LocationDotIcon } from "iconkit/icons/LocationDotIcon";
import { LocationDotSlashIcon } from "iconkit/icons/LocationDotSlashIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LobsterIcon": LobsterIcon,
  "LocationArrowIcon": LocationArrowIcon,
  "LocationArrowSlashIcon": LocationArrowSlashIcon,
  "LocationArrowUpIcon": LocationArrowUpIcon,
  "LocationCheckIcon": LocationCheckIcon,
  "LocationCrosshairsSlashIcon": LocationCrosshairsSlashIcon,
  "LocationDotIcon": LocationDotIcon,
  "LocationDotSlashIcon": LocationDotSlashIcon,
};
