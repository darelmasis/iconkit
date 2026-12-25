import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PlaneCircleXmarkIcon } from "iconkit/icons/PlaneCircleXmarkIcon";
import { PlaneDepartureIcon } from "iconkit/icons/PlaneDepartureIcon";
import { PlaneFlyingIcon } from "iconkit/icons/PlaneFlyingIcon";
import { PlaneIcon } from "iconkit/icons/PlaneIcon";
import { PlaneLandingGearIcon } from "iconkit/icons/PlaneLandingGearIcon";
import { PlaneLockIcon } from "iconkit/icons/PlaneLockIcon";
import { PlanePropIcon } from "iconkit/icons/PlanePropIcon";
import { PlaneSlashIcon } from "iconkit/icons/PlaneSlashIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PlaneCircleXmarkIcon": PlaneCircleXmarkIcon,
  "PlaneDepartureIcon": PlaneDepartureIcon,
  "PlaneFlyingIcon": PlaneFlyingIcon,
  "PlaneIcon": PlaneIcon,
  "PlaneLandingGearIcon": PlaneLandingGearIcon,
  "PlaneLockIcon": PlaneLockIcon,
  "PlanePropIcon": PlanePropIcon,
  "PlaneSlashIcon": PlaneSlashIcon,
};
