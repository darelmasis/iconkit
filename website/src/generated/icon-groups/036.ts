import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { AxeIcon } from "iconkit/icons/AxeIcon";
import { BIcon } from "iconkit/icons/BIcon";
import { BabyCarriageIcon } from "iconkit/icons/BabyCarriageIcon";
import { BabyIcon } from "iconkit/icons/BabyIcon";
import { BackpackIcon } from "iconkit/icons/BackpackIcon";
import { BackspaceIcon } from "iconkit/icons/BackspaceIcon";
import { BackwardFastIcon } from "iconkit/icons/BackwardFastIcon";
import { BackwardIcon } from "iconkit/icons/BackwardIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "AxeIcon": AxeIcon,
  "BIcon": BIcon,
  "BabyCarriageIcon": BabyCarriageIcon,
  "BabyIcon": BabyIcon,
  "BackpackIcon": BackpackIcon,
  "BackspaceIcon": BackspaceIcon,
  "BackwardFastIcon": BackwardFastIcon,
  "BackwardIcon": BackwardIcon,
};
