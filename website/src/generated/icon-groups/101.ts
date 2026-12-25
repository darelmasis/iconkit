import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ChartFftIcon } from "iconkit/icons/ChartFftIcon";
import { ChartGanttIcon } from "iconkit/icons/ChartGanttIcon";
import { ChartKanbanIcon } from "iconkit/icons/ChartKanbanIcon";
import { ChartLineDownIcon } from "iconkit/icons/ChartLineDownIcon";
import { ChartLineIcon } from "iconkit/icons/ChartLineIcon";
import { ChartLineUpDownIcon } from "iconkit/icons/ChartLineUpDownIcon";
import { ChartLineUpIcon } from "iconkit/icons/ChartLineUpIcon";
import { ChartMixedUpCircleCurrencyIcon } from "iconkit/icons/ChartMixedUpCircleCurrencyIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ChartFftIcon": ChartFftIcon,
  "ChartGanttIcon": ChartGanttIcon,
  "ChartKanbanIcon": ChartKanbanIcon,
  "ChartLineDownIcon": ChartLineDownIcon,
  "ChartLineIcon": ChartLineIcon,
  "ChartLineUpDownIcon": ChartLineUpDownIcon,
  "ChartLineUpIcon": ChartLineUpIcon,
  "ChartMixedUpCircleCurrencyIcon": ChartMixedUpCircleCurrencyIcon,
};
