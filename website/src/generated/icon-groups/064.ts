import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BowlHotIcon } from "iconkit/icons/BowlHotIcon";
import { BowlRiceIcon } from "iconkit/icons/BowlRiceIcon";
import { BowlSaladIcon } from "iconkit/icons/BowlSaladIcon";
import { BowlScoopIcon } from "iconkit/icons/BowlScoopIcon";
import { BowlScoopsIcon } from "iconkit/icons/BowlScoopsIcon";
import { BowlSoftServeIcon } from "iconkit/icons/BowlSoftServeIcon";
import { BowlSpoonIcon } from "iconkit/icons/BowlSpoonIcon";
import { BowlingBallIcon } from "iconkit/icons/BowlingBallIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BowlHotIcon": BowlHotIcon,
  "BowlRiceIcon": BowlRiceIcon,
  "BowlSaladIcon": BowlSaladIcon,
  "BowlScoopIcon": BowlScoopIcon,
  "BowlScoopsIcon": BowlScoopsIcon,
  "BowlSoftServeIcon": BowlSoftServeIcon,
  "BowlSpoonIcon": BowlSpoonIcon,
  "BowlingBallIcon": BowlingBallIcon,
};
