import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UserTagIcon } from "iconkit/icons/UserTagIcon";
import { UserTieHairIcon } from "iconkit/icons/UserTieHairIcon";
import { UserTieHairLongIcon } from "iconkit/icons/UserTieHairLongIcon";
import { UserTieHairMulletIcon } from "iconkit/icons/UserTieHairMulletIcon";
import { UserTieIcon } from "iconkit/icons/UserTieIcon";
import { UserTimesIcon } from "iconkit/icons/UserTimesIcon";
import { UserUnlockIcon } from "iconkit/icons/UserUnlockIcon";
import { UserViewfinderIcon } from "iconkit/icons/UserViewfinderIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UserTagIcon": UserTagIcon,
  "UserTieHairIcon": UserTieHairIcon,
  "UserTieHairLongIcon": UserTieHairLongIcon,
  "UserTieHairMulletIcon": UserTieHairMulletIcon,
  "UserTieIcon": UserTieIcon,
  "UserTimesIcon": UserTimesIcon,
  "UserUnlockIcon": UserUnlockIcon,
  "UserViewfinderIcon": UserViewfinderIcon,
};
