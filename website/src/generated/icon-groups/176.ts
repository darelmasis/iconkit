import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DiscDriveIcon } from "iconkit/icons/DiscDriveIcon";
import { DiscordIcon } from "iconkit/icons/DiscordIcon";
import { DiscourseIcon } from "iconkit/icons/DiscourseIcon";
import { DiseaseIcon } from "iconkit/icons/DiseaseIcon";
import { DisplayArrowDownIcon } from "iconkit/icons/DisplayArrowDownIcon";
import { DisplayChartUpCircleCurrencyIcon } from "iconkit/icons/DisplayChartUpCircleCurrencyIcon";
import { DisplayChartUpCircleDollarIcon } from "iconkit/icons/DisplayChartUpCircleDollarIcon";
import { DisplayChartUpIcon } from "iconkit/icons/DisplayChartUpIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DiscDriveIcon": DiscDriveIcon,
  "DiscordIcon": DiscordIcon,
  "DiscourseIcon": DiscourseIcon,
  "DiseaseIcon": DiseaseIcon,
  "DisplayArrowDownIcon": DisplayArrowDownIcon,
  "DisplayChartUpCircleCurrencyIcon": DisplayChartUpCircleCurrencyIcon,
  "DisplayChartUpCircleDollarIcon": DisplayChartUpCircleDollarIcon,
  "DisplayChartUpIcon": DisplayChartUpIcon,
};
