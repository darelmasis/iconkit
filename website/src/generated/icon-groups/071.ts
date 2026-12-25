import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BridgeIcon } from "iconkit/icons/BridgeIcon";
import { BridgeLockIcon } from "iconkit/icons/BridgeLockIcon";
import { BridgeSuspensionIcon } from "iconkit/icons/BridgeSuspensionIcon";
import { BridgeWaterIcon } from "iconkit/icons/BridgeWaterIcon";
import { BriefcaseArrowRightIcon } from "iconkit/icons/BriefcaseArrowRightIcon";
import { BriefcaseBlankIcon } from "iconkit/icons/BriefcaseBlankIcon";
import { BriefcaseClockIcon } from "iconkit/icons/BriefcaseClockIcon";
import { BriefcaseIcon } from "iconkit/icons/BriefcaseIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BridgeIcon": BridgeIcon,
  "BridgeLockIcon": BridgeLockIcon,
  "BridgeSuspensionIcon": BridgeSuspensionIcon,
  "BridgeWaterIcon": BridgeWaterIcon,
  "BriefcaseArrowRightIcon": BriefcaseArrowRightIcon,
  "BriefcaseBlankIcon": BriefcaseBlankIcon,
  "BriefcaseClockIcon": BriefcaseClockIcon,
  "BriefcaseIcon": BriefcaseIcon,
};
