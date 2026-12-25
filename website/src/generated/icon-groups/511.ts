import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UserChefHairLongIcon } from "iconkit/icons/UserChefHairLongIcon";
import { UserChefIcon } from "iconkit/icons/UserChefIcon";
import { UserCircleMinusIcon } from "iconkit/icons/UserCircleMinusIcon";
import { UserCirclePlusIcon } from "iconkit/icons/UserCirclePlusIcon";
import { UserClockIcon } from "iconkit/icons/UserClockIcon";
import { UserCogIcon } from "iconkit/icons/UserCogIcon";
import { UserConstructionIcon } from "iconkit/icons/UserConstructionIcon";
import { UserCowboyIcon } from "iconkit/icons/UserCowboyIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UserChefHairLongIcon": UserChefHairLongIcon,
  "UserChefIcon": UserChefIcon,
  "UserCircleMinusIcon": UserCircleMinusIcon,
  "UserCirclePlusIcon": UserCirclePlusIcon,
  "UserClockIcon": UserClockIcon,
  "UserCogIcon": UserCogIcon,
  "UserConstructionIcon": UserConstructionIcon,
  "UserCowboyIcon": UserCowboyIcon,
};
