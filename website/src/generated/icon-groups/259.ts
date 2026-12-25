import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HandHeartIcon } from "iconkit/icons/HandHeartIcon";
import { HandHoldingBoxIcon } from "iconkit/icons/HandHoldingBoxIcon";
import { HandHoldingCircleDollarIcon } from "iconkit/icons/HandHoldingCircleDollarIcon";
import { HandHoldingDollarIcon } from "iconkit/icons/HandHoldingDollarIcon";
import { HandHoldingDropletIcon } from "iconkit/icons/HandHoldingDropletIcon";
import { HandHoldingHandIcon } from "iconkit/icons/HandHoldingHandIcon";
import { HandHoldingHeartIcon } from "iconkit/icons/HandHoldingHeartIcon";
import { HandHoldingIcon } from "iconkit/icons/HandHoldingIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HandHeartIcon": HandHeartIcon,
  "HandHoldingBoxIcon": HandHoldingBoxIcon,
  "HandHoldingCircleDollarIcon": HandHoldingCircleDollarIcon,
  "HandHoldingDollarIcon": HandHoldingDollarIcon,
  "HandHoldingDropletIcon": HandHoldingDropletIcon,
  "HandHoldingHandIcon": HandHoldingHandIcon,
  "HandHoldingHeartIcon": HandHoldingHeartIcon,
  "HandHoldingIcon": HandHoldingIcon,
};
