import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ScalpelIcon } from "iconkit/icons/ScalpelIcon";
import { ScalpelLineDashedIcon } from "iconkit/icons/ScalpelLineDashedIcon";
import { ScannerIcon } from "iconkit/icons/ScannerIcon";
import { ScannerImageIcon } from "iconkit/icons/ScannerImageIcon";
import { ScannerKeyboardIcon } from "iconkit/icons/ScannerKeyboardIcon";
import { ScannerTouchscreenIcon } from "iconkit/icons/ScannerTouchscreenIcon";
import { ScarecrowIcon } from "iconkit/icons/ScarecrowIcon";
import { ScarfIcon } from "iconkit/icons/ScarfIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ScalpelIcon": ScalpelIcon,
  "ScalpelLineDashedIcon": ScalpelLineDashedIcon,
  "ScannerIcon": ScannerIcon,
  "ScannerImageIcon": ScannerImageIcon,
  "ScannerKeyboardIcon": ScannerKeyboardIcon,
  "ScannerTouchscreenIcon": ScannerTouchscreenIcon,
  "ScarecrowIcon": ScarecrowIcon,
  "ScarfIcon": ScarfIcon,
};
