import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CaretLargeUpIcon } from "iconkit/icons/CaretLargeUpIcon";
import { CaretLeftIcon } from "iconkit/icons/CaretLeftIcon";
import { CaretRightIcon } from "iconkit/icons/CaretRightIcon";
import { CaretSquareDownIcon } from "iconkit/icons/CaretSquareDownIcon";
import { CaretSquareLeftIcon } from "iconkit/icons/CaretSquareLeftIcon";
import { CaretSquareRightIcon } from "iconkit/icons/CaretSquareRightIcon";
import { CaretSquareUpIcon } from "iconkit/icons/CaretSquareUpIcon";
import { CaretUpIcon } from "iconkit/icons/CaretUpIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CaretLargeUpIcon": CaretLargeUpIcon,
  "CaretLeftIcon": CaretLeftIcon,
  "CaretRightIcon": CaretRightIcon,
  "CaretSquareDownIcon": CaretSquareDownIcon,
  "CaretSquareLeftIcon": CaretSquareLeftIcon,
  "CaretSquareRightIcon": CaretSquareRightIcon,
  "CaretSquareUpIcon": CaretSquareUpIcon,
  "CaretUpIcon": CaretUpIcon,
};
