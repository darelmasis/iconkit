import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LocationExclamationIcon } from "iconkit/icons/LocationExclamationIcon";
import { LocationIcon } from "iconkit/icons/LocationIcon";
import { LocationMinusIcon } from "iconkit/icons/LocationMinusIcon";
import { LocationPenIcon } from "iconkit/icons/LocationPenIcon";
import { LocationPinIcon } from "iconkit/icons/LocationPinIcon";
import { LocationPinLockIcon } from "iconkit/icons/LocationPinLockIcon";
import { LocationPinSlashIcon } from "iconkit/icons/LocationPinSlashIcon";
import { LocationPlusIcon } from "iconkit/icons/LocationPlusIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LocationExclamationIcon": LocationExclamationIcon,
  "LocationIcon": LocationIcon,
  "LocationMinusIcon": LocationMinusIcon,
  "LocationPenIcon": LocationPenIcon,
  "LocationPinIcon": LocationPinIcon,
  "LocationPinLockIcon": LocationPinLockIcon,
  "LocationPinSlashIcon": LocationPinSlashIcon,
  "LocationPlusIcon": LocationPlusIcon,
};
