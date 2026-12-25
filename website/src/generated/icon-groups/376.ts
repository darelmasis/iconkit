import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PhoneHangupIcon } from "iconkit/icons/PhoneHangupIcon";
import { PhoneIcon } from "iconkit/icons/PhoneIcon";
import { PhoneIntercomIcon } from "iconkit/icons/PhoneIntercomIcon";
import { PhoneMissedIcon } from "iconkit/icons/PhoneMissedIcon";
import { PhoneOfficeIcon } from "iconkit/icons/PhoneOfficeIcon";
import { PhonePlusIcon } from "iconkit/icons/PhonePlusIcon";
import { PhoneRotaryIcon } from "iconkit/icons/PhoneRotaryIcon";
import { PhoneSlashIcon } from "iconkit/icons/PhoneSlashIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PhoneHangupIcon": PhoneHangupIcon,
  "PhoneIcon": PhoneIcon,
  "PhoneIntercomIcon": PhoneIntercomIcon,
  "PhoneMissedIcon": PhoneMissedIcon,
  "PhoneOfficeIcon": PhoneOfficeIcon,
  "PhonePlusIcon": PhonePlusIcon,
  "PhoneRotaryIcon": PhoneRotaryIcon,
  "PhoneSlashIcon": PhoneSlashIcon,
};
