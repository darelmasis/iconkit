import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ShieldPlusIcon } from "iconkit/icons/ShieldPlusIcon";
import { ShieldQuarteredIcon } from "iconkit/icons/ShieldQuarteredIcon";
import { ShieldSlashIcon } from "iconkit/icons/ShieldSlashIcon";
import { ShieldTimesIcon } from "iconkit/icons/ShieldTimesIcon";
import { ShieldUserIcon } from "iconkit/icons/ShieldUserIcon";
import { ShieldVirusIcon } from "iconkit/icons/ShieldVirusIcon";
import { ShipIcon } from "iconkit/icons/ShipIcon";
import { ShipLargeIcon } from "iconkit/icons/ShipLargeIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ShieldPlusIcon": ShieldPlusIcon,
  "ShieldQuarteredIcon": ShieldQuarteredIcon,
  "ShieldSlashIcon": ShieldSlashIcon,
  "ShieldTimesIcon": ShieldTimesIcon,
  "ShieldUserIcon": ShieldUserIcon,
  "ShieldVirusIcon": ShieldVirusIcon,
  "ShipIcon": ShipIcon,
  "ShipLargeIcon": ShipLargeIcon,
};
