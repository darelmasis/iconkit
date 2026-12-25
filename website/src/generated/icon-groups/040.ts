import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BallYarnIcon } from "iconkit/icons/BallYarnIcon";
import { BalloonIcon } from "iconkit/icons/BalloonIcon";
import { BalloonsIcon } from "iconkit/icons/BalloonsIcon";
import { BallotCheckIcon } from "iconkit/icons/BallotCheckIcon";
import { BallotIcon } from "iconkit/icons/BallotIcon";
import { BanBugIcon } from "iconkit/icons/BanBugIcon";
import { BanIcon } from "iconkit/icons/BanIcon";
import { BanParkingIcon } from "iconkit/icons/BanParkingIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BallYarnIcon": BallYarnIcon,
  "BalloonIcon": BalloonIcon,
  "BalloonsIcon": BalloonsIcon,
  "BallotCheckIcon": BallotCheckIcon,
  "BallotIcon": BallotIcon,
  "BanBugIcon": BanBugIcon,
  "BanIcon": BanIcon,
  "BanParkingIcon": BanParkingIcon,
};
