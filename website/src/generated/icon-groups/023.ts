import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowSquareDownIcon } from "iconkit/icons/ArrowSquareDownIcon";
import { ArrowSquareLeftIcon } from "iconkit/icons/ArrowSquareLeftIcon";
import { ArrowSquareRightIcon } from "iconkit/icons/ArrowSquareRightIcon";
import { ArrowSquareUpIcon } from "iconkit/icons/ArrowSquareUpIcon";
import { ArrowToTopIcon } from "iconkit/icons/ArrowToTopIcon";
import { ArrowTrendDownIcon } from "iconkit/icons/ArrowTrendDownIcon";
import { ArrowTrendUpIcon } from "iconkit/icons/ArrowTrendUpIcon";
import { ArrowTurnDownIcon } from "iconkit/icons/ArrowTurnDownIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowSquareDownIcon": ArrowSquareDownIcon,
  "ArrowSquareLeftIcon": ArrowSquareLeftIcon,
  "ArrowSquareRightIcon": ArrowSquareRightIcon,
  "ArrowSquareUpIcon": ArrowSquareUpIcon,
  "ArrowToTopIcon": ArrowToTopIcon,
  "ArrowTrendDownIcon": ArrowTrendDownIcon,
  "ArrowTrendUpIcon": ArrowTrendUpIcon,
  "ArrowTurnDownIcon": ArrowTurnDownIcon,
};
