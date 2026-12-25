import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BowlingBallPinIcon } from "iconkit/icons/BowlingBallPinIcon";
import { BowlingPinsIcon } from "iconkit/icons/BowlingPinsIcon";
import { BoxAltIcon } from "iconkit/icons/BoxAltIcon";
import { BoxArrowDownArrowUpIcon } from "iconkit/icons/BoxArrowDownArrowUpIcon";
import { BoxArrowDownIcon } from "iconkit/icons/BoxArrowDownIcon";
import { BoxArrowDownMagnifyingGlassIcon } from "iconkit/icons/BoxArrowDownMagnifyingGlassIcon";
import { BoxArrowUpIcon } from "iconkit/icons/BoxArrowUpIcon";
import { BoxBallotIcon } from "iconkit/icons/BoxBallotIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BowlingBallPinIcon": BowlingBallPinIcon,
  "BowlingPinsIcon": BowlingPinsIcon,
  "BoxAltIcon": BoxAltIcon,
  "BoxArrowDownArrowUpIcon": BoxArrowDownArrowUpIcon,
  "BoxArrowDownIcon": BoxArrowDownIcon,
  "BoxArrowDownMagnifyingGlassIcon": BoxArrowDownMagnifyingGlassIcon,
  "BoxArrowUpIcon": BoxArrowUpIcon,
  "BoxBallotIcon": BoxBallotIcon,
};
