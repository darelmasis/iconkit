import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowUpFromSquareIcon } from "iconkit/icons/ArrowUpFromSquareIcon";
import { ArrowUpFromWaterPumpIcon } from "iconkit/icons/ArrowUpFromWaterPumpIcon";
import { ArrowUpIcon } from "iconkit/icons/ArrowUpIcon";
import { ArrowUpLeftFromCircleIcon } from "iconkit/icons/ArrowUpLeftFromCircleIcon";
import { ArrowUpLeftIcon } from "iconkit/icons/ArrowUpLeftIcon";
import { ArrowUpLongIcon } from "iconkit/icons/ArrowUpLongIcon";
import { ArrowUpLongToLineIcon } from "iconkit/icons/ArrowUpLongToLineIcon";
import { ArrowUpRightAndArrowDownLeftFromCenterIcon } from "iconkit/icons/ArrowUpRightAndArrowDownLeftFromCenterIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowUpFromSquareIcon": ArrowUpFromSquareIcon,
  "ArrowUpFromWaterPumpIcon": ArrowUpFromWaterPumpIcon,
  "ArrowUpIcon": ArrowUpIcon,
  "ArrowUpLeftFromCircleIcon": ArrowUpLeftFromCircleIcon,
  "ArrowUpLeftIcon": ArrowUpLeftIcon,
  "ArrowUpLongIcon": ArrowUpLongIcon,
  "ArrowUpLongToLineIcon": ArrowUpLongToLineIcon,
  "ArrowUpRightAndArrowDownLeftFromCenterIcon": ArrowUpRightAndArrowDownLeftFromCenterIcon,
};
