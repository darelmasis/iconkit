import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MapLocationIcon } from "iconkit/icons/MapLocationIcon";
import { MapPinIcon } from "iconkit/icons/MapPinIcon";
import { MapSignsIcon } from "iconkit/icons/MapSignsIcon";
import { MarkdownIcon } from "iconkit/icons/MarkdownIcon";
import { MarkerIcon } from "iconkit/icons/MarkerIcon";
import { MarsAndVenusBurstIcon } from "iconkit/icons/MarsAndVenusBurstIcon";
import { MarsAndVenusIcon } from "iconkit/icons/MarsAndVenusIcon";
import { MarsDoubleIcon } from "iconkit/icons/MarsDoubleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MapLocationIcon": MapLocationIcon,
  "MapPinIcon": MapPinIcon,
  "MapSignsIcon": MapSignsIcon,
  "MarkdownIcon": MarkdownIcon,
  "MarkerIcon": MarkerIcon,
  "MarsAndVenusBurstIcon": MarsAndVenusBurstIcon,
  "MarsAndVenusIcon": MarsAndVenusIcon,
  "MarsDoubleIcon": MarsDoubleIcon,
};
