import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ChevronDoubleDownIcon } from "iconkit/icons/ChevronDoubleDownIcon";
import { ChevronDoubleLeftIcon } from "iconkit/icons/ChevronDoubleLeftIcon";
import { ChevronDoubleRightIcon } from "iconkit/icons/ChevronDoubleRightIcon";
import { ChevronDoubleUpIcon } from "iconkit/icons/ChevronDoubleUpIcon";
import { ChevronDownIcon } from "iconkit/icons/ChevronDownIcon";
import { ChevronLeftIcon } from "iconkit/icons/ChevronLeftIcon";
import { ChevronRightIcon } from "iconkit/icons/ChevronRightIcon";
import { ChevronSquareDownIcon } from "iconkit/icons/ChevronSquareDownIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ChevronDoubleDownIcon": ChevronDoubleDownIcon,
  "ChevronDoubleLeftIcon": ChevronDoubleLeftIcon,
  "ChevronDoubleRightIcon": ChevronDoubleRightIcon,
  "ChevronDoubleUpIcon": ChevronDoubleUpIcon,
  "ChevronDownIcon": ChevronDownIcon,
  "ChevronLeftIcon": ChevronLeftIcon,
  "ChevronRightIcon": ChevronRightIcon,
  "ChevronSquareDownIcon": ChevronSquareDownIcon,
};
