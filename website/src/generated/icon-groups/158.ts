import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CornerIcon } from "iconkit/icons/CornerIcon";
import { CottonBureauIcon } from "iconkit/icons/CottonBureauIcon";
import { CouchIcon } from "iconkit/icons/CouchIcon";
import { CouchSmallIcon } from "iconkit/icons/CouchSmallIcon";
import { CourtSportIcon } from "iconkit/icons/CourtSportIcon";
import { CowIcon } from "iconkit/icons/CowIcon";
import { CowbellCirclePlusIcon } from "iconkit/icons/CowbellCirclePlusIcon";
import { CowbellIcon } from "iconkit/icons/CowbellIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CornerIcon": CornerIcon,
  "CottonBureauIcon": CottonBureauIcon,
  "CouchIcon": CouchIcon,
  "CouchSmallIcon": CouchSmallIcon,
  "CourtSportIcon": CourtSportIcon,
  "CowIcon": CowIcon,
  "CowbellCirclePlusIcon": CowbellCirclePlusIcon,
  "CowbellIcon": CowbellIcon,
};
