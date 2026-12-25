import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HomeIcon } from "iconkit/icons/HomeIcon";
import { HomeLgIcon } from "iconkit/icons/HomeLgIcon";
import { HomeUserIcon } from "iconkit/icons/HomeUserIcon";
import { HoneyPotIcon } from "iconkit/icons/HoneyPotIcon";
import { HoodCloakIcon } from "iconkit/icons/HoodCloakIcon";
import { HooliIcon } from "iconkit/icons/HooliIcon";
import { HorizontalRuleIcon } from "iconkit/icons/HorizontalRuleIcon";
import { HornbillIcon } from "iconkit/icons/HornbillIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HomeIcon": HomeIcon,
  "HomeLgIcon": HomeLgIcon,
  "HomeUserIcon": HomeUserIcon,
  "HoneyPotIcon": HoneyPotIcon,
  "HoodCloakIcon": HoodCloakIcon,
  "HooliIcon": HooliIcon,
  "HorizontalRuleIcon": HorizontalRuleIcon,
  "HornbillIcon": HornbillIcon,
};
