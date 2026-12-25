import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HeaderIcon } from "iconkit/icons/HeaderIcon";
import { HeadphonesIcon } from "iconkit/icons/HeadphonesIcon";
import { HeadphonesSlashIcon } from "iconkit/icons/HeadphonesSlashIcon";
import { HeadsetIcon } from "iconkit/icons/HeadsetIcon";
import { HeartBrokenIcon } from "iconkit/icons/HeartBrokenIcon";
import { HeartCircleBoltIcon } from "iconkit/icons/HeartCircleBoltIcon";
import { HeartCircleCheckIcon } from "iconkit/icons/HeartCircleCheckIcon";
import { HeartCircleExclamationIcon } from "iconkit/icons/HeartCircleExclamationIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HeaderIcon": HeaderIcon,
  "HeadphonesIcon": HeadphonesIcon,
  "HeadphonesSlashIcon": HeadphonesSlashIcon,
  "HeadsetIcon": HeadsetIcon,
  "HeartBrokenIcon": HeartBrokenIcon,
  "HeartCircleBoltIcon": HeartCircleBoltIcon,
  "HeartCircleCheckIcon": HeartCircleCheckIcon,
  "HeartCircleExclamationIcon": HeartCircleExclamationIcon,
};
