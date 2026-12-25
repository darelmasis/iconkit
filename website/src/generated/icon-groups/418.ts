import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SensorCloudIcon } from "iconkit/icons/SensorCloudIcon";
import { SensorFireIcon } from "iconkit/icons/SensorFireIcon";
import { SensorIcon } from "iconkit/icons/SensorIcon";
import { SensorOnIcon } from "iconkit/icons/SensorOnIcon";
import { ServerIcon } from "iconkit/icons/ServerIcon";
import { ServicestackIcon } from "iconkit/icons/ServicestackIcon";
import { ShapesIcon } from "iconkit/icons/ShapesIcon";
import { ShareAllIcon } from "iconkit/icons/ShareAllIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SensorCloudIcon": SensorCloudIcon,
  "SensorFireIcon": SensorFireIcon,
  "SensorIcon": SensorIcon,
  "SensorOnIcon": SensorOnIcon,
  "ServerIcon": ServerIcon,
  "ServicestackIcon": ServicestackIcon,
  "ShapesIcon": ShapesIcon,
  "ShareAllIcon": ShareAllIcon,
};
