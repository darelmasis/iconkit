import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowDownAZIcon } from "iconkit/icons/ArrowDownAZIcon";
import { ArrowDownArrowUpIcon } from "iconkit/icons/ArrowDownArrowUpIcon";
import { ArrowDownBigSmallIcon } from "iconkit/icons/ArrowDownBigSmallIcon";
import { ArrowDownFromArcIcon } from "iconkit/icons/ArrowDownFromArcIcon";
import { ArrowDownFromBracketIcon } from "iconkit/icons/ArrowDownFromBracketIcon";
import { ArrowDownFromDottedLineIcon } from "iconkit/icons/ArrowDownFromDottedLineIcon";
import { ArrowDownFromLineIcon } from "iconkit/icons/ArrowDownFromLineIcon";
import { ArrowDownIcon } from "iconkit/icons/ArrowDownIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowDownAZIcon": ArrowDownAZIcon,
  "ArrowDownArrowUpIcon": ArrowDownArrowUpIcon,
  "ArrowDownBigSmallIcon": ArrowDownBigSmallIcon,
  "ArrowDownFromArcIcon": ArrowDownFromArcIcon,
  "ArrowDownFromBracketIcon": ArrowDownFromBracketIcon,
  "ArrowDownFromDottedLineIcon": ArrowDownFromDottedLineIcon,
  "ArrowDownFromLineIcon": ArrowDownFromLineIcon,
  "ArrowDownIcon": ArrowDownIcon,
};
