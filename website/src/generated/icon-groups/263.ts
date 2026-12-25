import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HandsBoundIcon } from "iconkit/icons/HandsBoundIcon";
import { HandsBubblesIcon } from "iconkit/icons/HandsBubblesIcon";
import { HandsClappingIcon } from "iconkit/icons/HandsClappingIcon";
import { HandsHeartIcon } from "iconkit/icons/HandsHeartIcon";
import { HandsHelpingIcon } from "iconkit/icons/HandsHelpingIcon";
import { HandsHoldingChildIcon } from "iconkit/icons/HandsHoldingChildIcon";
import { HandsHoldingCircleIcon } from "iconkit/icons/HandsHoldingCircleIcon";
import { HandsHoldingDollarIcon } from "iconkit/icons/HandsHoldingDollarIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HandsBoundIcon": HandsBoundIcon,
  "HandsBubblesIcon": HandsBubblesIcon,
  "HandsClappingIcon": HandsClappingIcon,
  "HandsHeartIcon": HandsHeartIcon,
  "HandsHelpingIcon": HandsHelpingIcon,
  "HandsHoldingChildIcon": HandsHoldingChildIcon,
  "HandsHoldingCircleIcon": HandsHoldingCircleIcon,
  "HandsHoldingDollarIcon": HandsHoldingDollarIcon,
};
