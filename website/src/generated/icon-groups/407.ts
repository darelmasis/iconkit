import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { RotateBackIcon } from "iconkit/icons/RotateBackIcon";
import { RotateExclamationIcon } from "iconkit/icons/RotateExclamationIcon";
import { RotateIcon } from "iconkit/icons/RotateIcon";
import { RotateReverseIcon } from "iconkit/icons/RotateReverseIcon";
import { RoubleIcon } from "iconkit/icons/RoubleIcon";
import { RouteHighwayIcon } from "iconkit/icons/RouteHighwayIcon";
import { RouteIcon } from "iconkit/icons/RouteIcon";
import { RouteInterstateIcon } from "iconkit/icons/RouteInterstateIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "RotateBackIcon": RotateBackIcon,
  "RotateExclamationIcon": RotateExclamationIcon,
  "RotateIcon": RotateIcon,
  "RotateReverseIcon": RotateReverseIcon,
  "RoubleIcon": RoubleIcon,
  "RouteHighwayIcon": RouteHighwayIcon,
  "RouteIcon": RouteIcon,
  "RouteInterstateIcon": RouteInterstateIcon,
};
