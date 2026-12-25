import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CaretCircleDownIcon } from "iconkit/icons/CaretCircleDownIcon";
import { CaretCircleLeftIcon } from "iconkit/icons/CaretCircleLeftIcon";
import { CaretCircleRightIcon } from "iconkit/icons/CaretCircleRightIcon";
import { CaretCircleUpIcon } from "iconkit/icons/CaretCircleUpIcon";
import { CaretDownIcon } from "iconkit/icons/CaretDownIcon";
import { CaretLargeDownIcon } from "iconkit/icons/CaretLargeDownIcon";
import { CaretLargeLeftIcon } from "iconkit/icons/CaretLargeLeftIcon";
import { CaretLargeRightIcon } from "iconkit/icons/CaretLargeRightIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CaretCircleDownIcon": CaretCircleDownIcon,
  "CaretCircleLeftIcon": CaretCircleLeftIcon,
  "CaretCircleRightIcon": CaretCircleRightIcon,
  "CaretCircleUpIcon": CaretCircleUpIcon,
  "CaretDownIcon": CaretDownIcon,
  "CaretLargeDownIcon": CaretLargeDownIcon,
  "CaretLargeLeftIcon": CaretLargeLeftIcon,
  "CaretLargeRightIcon": CaretLargeRightIcon,
};
