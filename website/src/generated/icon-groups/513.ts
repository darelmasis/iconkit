import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UserFriendsIcon } from "iconkit/icons/UserFriendsIcon";
import { UserGraduateIcon } from "iconkit/icons/UserGraduateIcon";
import { UserGroupCrownIcon } from "iconkit/icons/UserGroupCrownIcon";
import { UserGroupSimpleIcon } from "iconkit/icons/UserGroupSimpleIcon";
import { UserHairBunsIcon } from "iconkit/icons/UserHairBunsIcon";
import { UserHairIcon } from "iconkit/icons/UserHairIcon";
import { UserHairLongIcon } from "iconkit/icons/UserHairLongIcon";
import { UserHatTieIcon } from "iconkit/icons/UserHatTieIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UserFriendsIcon": UserFriendsIcon,
  "UserGraduateIcon": UserGraduateIcon,
  "UserGroupCrownIcon": UserGroupCrownIcon,
  "UserGroupSimpleIcon": UserGroupSimpleIcon,
  "UserHairBunsIcon": UserHairBunsIcon,
  "UserHairIcon": UserHairIcon,
  "UserHairLongIcon": UserHairLongIcon,
  "UserHatTieIcon": UserHatTieIcon,
};
