import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HandPointerIcon } from "iconkit/icons/HandPointerIcon";
import { HandReceivingIcon } from "iconkit/icons/HandReceivingIcon";
import { HandScissorsIcon } from "iconkit/icons/HandScissorsIcon";
import { HandShakaIcon } from "iconkit/icons/HandShakaIcon";
import { HandSparklesIcon } from "iconkit/icons/HandSparklesIcon";
import { HandSpockIcon } from "iconkit/icons/HandSpockIcon";
import { HandWaveIcon } from "iconkit/icons/HandWaveIcon";
import { HandcuffsIcon } from "iconkit/icons/HandcuffsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HandPointerIcon": HandPointerIcon,
  "HandReceivingIcon": HandReceivingIcon,
  "HandScissorsIcon": HandScissorsIcon,
  "HandShakaIcon": HandShakaIcon,
  "HandSparklesIcon": HandSparklesIcon,
  "HandSpockIcon": HandSpockIcon,
  "HandWaveIcon": HandWaveIcon,
  "HandcuffsIcon": HandcuffsIcon,
};
