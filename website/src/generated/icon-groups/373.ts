import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PersonSwimmingIcon } from "iconkit/icons/PersonSwimmingIcon";
import { PersonSwimmingPoolIcon } from "iconkit/icons/PersonSwimmingPoolIcon";
import { PersonSwimmingWaterIcon } from "iconkit/icons/PersonSwimmingWaterIcon";
import { PersonThroughWindowIcon } from "iconkit/icons/PersonThroughWindowIcon";
import { PersonToDoorIcon } from "iconkit/icons/PersonToDoorIcon";
import { PersonToPortalIcon } from "iconkit/icons/PersonToPortalIcon";
import { PersonWalkingArrowLoopLeftIcon } from "iconkit/icons/PersonWalkingArrowLoopLeftIcon";
import { PersonWalkingArrowRightIcon } from "iconkit/icons/PersonWalkingArrowRightIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PersonSwimmingIcon": PersonSwimmingIcon,
  "PersonSwimmingPoolIcon": PersonSwimmingPoolIcon,
  "PersonSwimmingWaterIcon": PersonSwimmingWaterIcon,
  "PersonThroughWindowIcon": PersonThroughWindowIcon,
  "PersonToDoorIcon": PersonToDoorIcon,
  "PersonToPortalIcon": PersonToPortalIcon,
  "PersonWalkingArrowLoopLeftIcon": PersonWalkingArrowLoopLeftIcon,
  "PersonWalkingArrowRightIcon": PersonWalkingArrowRightIcon,
};
