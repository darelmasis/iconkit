import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ChartMixedUpCircleDollarIcon } from "iconkit/icons/ChartMixedUpCircleDollarIcon";
import { ChartNetworkIcon } from "iconkit/icons/ChartNetworkIcon";
import { ChartPieAltIcon } from "iconkit/icons/ChartPieAltIcon";
import { ChartPieIcon } from "iconkit/icons/ChartPieIcon";
import { ChartPieSimpleCircleCurrencyIcon } from "iconkit/icons/ChartPieSimpleCircleCurrencyIcon";
import { ChartPieSimpleCircleDollarIcon } from "iconkit/icons/ChartPieSimpleCircleDollarIcon";
import { ChartPyramidIcon } from "iconkit/icons/ChartPyramidIcon";
import { ChartRadarIcon } from "iconkit/icons/ChartRadarIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ChartMixedUpCircleDollarIcon": ChartMixedUpCircleDollarIcon,
  "ChartNetworkIcon": ChartNetworkIcon,
  "ChartPieAltIcon": ChartPieAltIcon,
  "ChartPieIcon": ChartPieIcon,
  "ChartPieSimpleCircleCurrencyIcon": ChartPieSimpleCircleCurrencyIcon,
  "ChartPieSimpleCircleDollarIcon": ChartPieSimpleCircleDollarIcon,
  "ChartPyramidIcon": ChartPyramidIcon,
  "ChartRadarIcon": ChartRadarIcon,
};
