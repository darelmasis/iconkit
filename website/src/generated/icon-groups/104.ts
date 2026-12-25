import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ChartWaterfallIcon } from "iconkit/icons/ChartWaterfallIcon";
import { CheckCircleIcon } from "iconkit/icons/CheckCircleIcon";
import { CheckDoubleIcon } from "iconkit/icons/CheckDoubleIcon";
import { CheckIcon } from "iconkit/icons/CheckIcon";
import { CheckSquareIcon } from "iconkit/icons/CheckSquareIcon";
import { CheckToSlotIcon } from "iconkit/icons/CheckToSlotIcon";
import { CheeseIcon } from "iconkit/icons/CheeseIcon";
import { CheeseSwissIcon } from "iconkit/icons/CheeseSwissIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ChartWaterfallIcon": ChartWaterfallIcon,
  "CheckCircleIcon": CheckCircleIcon,
  "CheckDoubleIcon": CheckDoubleIcon,
  "CheckIcon": CheckIcon,
  "CheckSquareIcon": CheckSquareIcon,
  "CheckToSlotIcon": CheckToSlotIcon,
  "CheeseIcon": CheeseIcon,
  "CheeseSwissIcon": CheeseSwissIcon,
};
