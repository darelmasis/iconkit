import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DropletIcon } from "iconkit/icons/DropletIcon";
import { DropletPercentIcon } from "iconkit/icons/DropletPercentIcon";
import { DropletPlusIcon } from "iconkit/icons/DropletPlusIcon";
import { DropletSlashIcon } from "iconkit/icons/DropletSlashIcon";
import { DrumIcon } from "iconkit/icons/DrumIcon";
import { DrumSteelpanIcon } from "iconkit/icons/DrumSteelpanIcon";
import { DrumstickBiteIcon } from "iconkit/icons/DrumstickBiteIcon";
import { DrumstickIcon } from "iconkit/icons/DrumstickIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DropletIcon": DropletIcon,
  "DropletPercentIcon": DropletPercentIcon,
  "DropletPlusIcon": DropletPlusIcon,
  "DropletSlashIcon": DropletSlashIcon,
  "DrumIcon": DrumIcon,
  "DrumSteelpanIcon": DrumSteelpanIcon,
  "DrumstickBiteIcon": DrumstickBiteIcon,
  "DrumstickIcon": DrumstickIcon,
};
