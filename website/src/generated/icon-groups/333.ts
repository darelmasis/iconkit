import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MobileButtonIcon } from "iconkit/icons/MobileButtonIcon";
import { MobileIcon } from "iconkit/icons/MobileIcon";
import { MobileIphoneIcon } from "iconkit/icons/MobileIphoneIcon";
import { MobileRetroIcon } from "iconkit/icons/MobileRetroIcon";
import { MobileRotateIcon } from "iconkit/icons/MobileRotateIcon";
import { MobileRotateReverseIcon } from "iconkit/icons/MobileRotateReverseIcon";
import { MobileSignalIcon } from "iconkit/icons/MobileSignalIcon";
import { MobileSignalOutIcon } from "iconkit/icons/MobileSignalOutIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MobileButtonIcon": MobileButtonIcon,
  "MobileIcon": MobileIcon,
  "MobileIphoneIcon": MobileIphoneIcon,
  "MobileRetroIcon": MobileRetroIcon,
  "MobileRotateIcon": MobileRotateIcon,
  "MobileRotateReverseIcon": MobileRotateReverseIcon,
  "MobileSignalIcon": MobileSignalIcon,
  "MobileSignalOutIcon": MobileSignalOutIcon,
};
