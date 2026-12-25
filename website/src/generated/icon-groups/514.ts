import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UserHatTieMagnifyingGlassIcon } from "iconkit/icons/UserHatTieMagnifyingGlassIcon";
import { UserHeadsetIcon } from "iconkit/icons/UserHeadsetIcon";
import { UserHoodieIcon } from "iconkit/icons/UserHoodieIcon";
import { UserIcon } from "iconkit/icons/UserIcon";
import { UserInjuredIcon } from "iconkit/icons/UserInjuredIcon";
import { UserKeyIcon } from "iconkit/icons/UserKeyIcon";
import { UserLockIcon } from "iconkit/icons/UserLockIcon";
import { UserMagnifyingGlassIcon } from "iconkit/icons/UserMagnifyingGlassIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UserHatTieMagnifyingGlassIcon": UserHatTieMagnifyingGlassIcon,
  "UserHeadsetIcon": UserHeadsetIcon,
  "UserHoodieIcon": UserHoodieIcon,
  "UserIcon": UserIcon,
  "UserInjuredIcon": UserInjuredIcon,
  "UserKeyIcon": UserKeyIcon,
  "UserLockIcon": UserLockIcon,
  "UserMagnifyingGlassIcon": UserMagnifyingGlassIcon,
};
