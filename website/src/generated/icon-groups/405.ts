import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { RoadCircleExclamationIcon } from "iconkit/icons/RoadCircleExclamationIcon";
import { RoadCircleXmarkIcon } from "iconkit/icons/RoadCircleXmarkIcon";
import { RoadIcon } from "iconkit/icons/RoadIcon";
import { RoadLockIcon } from "iconkit/icons/RoadLockIcon";
import { RoadSpikesIcon } from "iconkit/icons/RoadSpikesIcon";
import { RobloxCreatorStudioIcon } from "iconkit/icons/RobloxCreatorStudioIcon";
import { RobotAstromechIcon } from "iconkit/icons/RobotAstromechIcon";
import { RobotIcon } from "iconkit/icons/RobotIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "RoadCircleExclamationIcon": RoadCircleExclamationIcon,
  "RoadCircleXmarkIcon": RoadCircleXmarkIcon,
  "RoadIcon": RoadIcon,
  "RoadLockIcon": RoadLockIcon,
  "RoadSpikesIcon": RoadSpikesIcon,
  "RobloxCreatorStudioIcon": RobloxCreatorStudioIcon,
  "RobotAstromechIcon": RobotAstromechIcon,
  "RobotIcon": RobotIcon,
};
