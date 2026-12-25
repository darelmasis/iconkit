import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BufferIcon } from "iconkit/icons/BufferIcon";
import { BugIcon } from "iconkit/icons/BugIcon";
import { BugSlashIcon } from "iconkit/icons/BugSlashIcon";
import { BugsIcon } from "iconkit/icons/BugsIcon";
import { BuildAwesomeIcon } from "iconkit/icons/BuildAwesomeIcon";
import { BuildingCircleArrowRightIcon } from "iconkit/icons/BuildingCircleArrowRightIcon";
import { BuildingCircleCheckIcon } from "iconkit/icons/BuildingCircleCheckIcon";
import { BuildingCircleExclamationIcon } from "iconkit/icons/BuildingCircleExclamationIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BufferIcon": BufferIcon,
  "BugIcon": BugIcon,
  "BugSlashIcon": BugSlashIcon,
  "BugsIcon": BugsIcon,
  "BuildAwesomeIcon": BuildAwesomeIcon,
  "BuildingCircleArrowRightIcon": BuildingCircleArrowRightIcon,
  "BuildingCircleCheckIcon": BuildingCircleCheckIcon,
  "BuildingCircleExclamationIcon": BuildingCircleExclamationIcon,
};
