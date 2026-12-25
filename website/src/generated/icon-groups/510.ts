import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UsbIcon } from "iconkit/icons/UsbIcon";
import { UserAlienIcon } from "iconkit/icons/UserAlienIcon";
import { UserAltSlashIcon } from "iconkit/icons/UserAltSlashIcon";
import { UserAstronautIcon } from "iconkit/icons/UserAstronautIcon";
import { UserBeardBoltIcon } from "iconkit/icons/UserBeardBoltIcon";
import { UserBeardIcon } from "iconkit/icons/UserBeardIcon";
import { UserBountyHunterIcon } from "iconkit/icons/UserBountyHunterIcon";
import { UserCheckIcon } from "iconkit/icons/UserCheckIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UsbIcon": UsbIcon,
  "UserAlienIcon": UserAlienIcon,
  "UserAltSlashIcon": UserAltSlashIcon,
  "UserAstronautIcon": UserAstronautIcon,
  "UserBeardBoltIcon": UserBeardBoltIcon,
  "UserBeardIcon": UserBeardIcon,
  "UserBountyHunterIcon": UserBountyHunterIcon,
  "UserCheckIcon": UserCheckIcon,
};
