import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ChartScatter3dIcon } from "iconkit/icons/ChartScatter3dIcon";
import { ChartScatterBubbleIcon } from "iconkit/icons/ChartScatterBubbleIcon";
import { ChartScatterIcon } from "iconkit/icons/ChartScatterIcon";
import { ChartSimpleHorizontalIcon } from "iconkit/icons/ChartSimpleHorizontalIcon";
import { ChartSimpleIcon } from "iconkit/icons/ChartSimpleIcon";
import { ChartSineIcon } from "iconkit/icons/ChartSineIcon";
import { ChartTreeMapIcon } from "iconkit/icons/ChartTreeMapIcon";
import { ChartUserIcon } from "iconkit/icons/ChartUserIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ChartScatter3dIcon": ChartScatter3dIcon,
  "ChartScatterBubbleIcon": ChartScatterBubbleIcon,
  "ChartScatterIcon": ChartScatterIcon,
  "ChartSimpleHorizontalIcon": ChartSimpleHorizontalIcon,
  "ChartSimpleIcon": ChartSimpleIcon,
  "ChartSineIcon": ChartSineIcon,
  "ChartTreeMapIcon": ChartTreeMapIcon,
  "ChartUserIcon": ChartUserIcon,
};
