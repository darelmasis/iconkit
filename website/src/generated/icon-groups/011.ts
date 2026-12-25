import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArchLinuxIcon } from "iconkit/icons/ArchLinuxIcon";
import { ArchiveIcon } from "iconkit/icons/ArchiveIcon";
import { ArchwayIcon } from "iconkit/icons/ArchwayIcon";
import { AreaChartIcon } from "iconkit/icons/AreaChartIcon";
import { AriesIcon } from "iconkit/icons/AriesIcon";
import { ArrowAltCircleDownIcon } from "iconkit/icons/ArrowAltCircleDownIcon";
import { ArrowAltCircleLeftIcon } from "iconkit/icons/ArrowAltCircleLeftIcon";
import { ArrowAltCircleRightIcon } from "iconkit/icons/ArrowAltCircleRightIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArchLinuxIcon": ArchLinuxIcon,
  "ArchiveIcon": ArchiveIcon,
  "ArchwayIcon": ArchwayIcon,
  "AreaChartIcon": AreaChartIcon,
  "AriesIcon": AriesIcon,
  "ArrowAltCircleDownIcon": ArrowAltCircleDownIcon,
  "ArrowAltCircleLeftIcon": ArrowAltCircleLeftIcon,
  "ArrowAltCircleRightIcon": ArrowAltCircleRightIcon,
};
