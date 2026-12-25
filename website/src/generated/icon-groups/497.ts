import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TriangleIcon } from "iconkit/icons/TriangleIcon";
import { TriangleInstrumentIcon } from "iconkit/icons/TriangleInstrumentIcon";
import { TricycleAdultIcon } from "iconkit/icons/TricycleAdultIcon";
import { TricycleIcon } from "iconkit/icons/TricycleIcon";
import { TrilliumIcon } from "iconkit/icons/TrilliumIcon";
import { TripleChevronsDownIcon } from "iconkit/icons/TripleChevronsDownIcon";
import { TripleChevronsLeftIcon } from "iconkit/icons/TripleChevronsLeftIcon";
import { TripleChevronsRightIcon } from "iconkit/icons/TripleChevronsRightIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TriangleIcon": TriangleIcon,
  "TriangleInstrumentIcon": TriangleInstrumentIcon,
  "TricycleAdultIcon": TricycleAdultIcon,
  "TricycleIcon": TricycleIcon,
  "TrilliumIcon": TrilliumIcon,
  "TripleChevronsDownIcon": TripleChevronsDownIcon,
  "TripleChevronsLeftIcon": TripleChevronsLeftIcon,
  "TripleChevronsRightIcon": TripleChevronsRightIcon,
};
