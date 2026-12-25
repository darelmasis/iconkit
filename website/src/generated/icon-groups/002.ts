import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { AirConditionerIcon } from "iconkit/icons/AirConditionerIcon";
import { AirFreshenerIcon } from "iconkit/icons/AirFreshenerIcon";
import { AirbnbIcon } from "iconkit/icons/AirbnbIcon";
import { AirplayAudioIcon } from "iconkit/icons/AirplayAudioIcon";
import { AirplayIcon } from "iconkit/icons/AirplayIcon";
import { AlarmClockIcon } from "iconkit/icons/AlarmClockIcon";
import { AlarmExclamationIcon } from "iconkit/icons/AlarmExclamationIcon";
import { AlarmMinusIcon } from "iconkit/icons/AlarmMinusIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "AirConditionerIcon": AirConditionerIcon,
  "AirFreshenerIcon": AirFreshenerIcon,
  "AirbnbIcon": AirbnbIcon,
  "AirplayAudioIcon": AirplayAudioIcon,
  "AirplayIcon": AirplayIcon,
  "AlarmClockIcon": AlarmClockIcon,
  "AlarmExclamationIcon": AlarmExclamationIcon,
  "AlarmMinusIcon": AlarmMinusIcon,
};
