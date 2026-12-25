import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TruckContainerEmptyIcon } from "iconkit/icons/TruckContainerEmptyIcon";
import { TruckContainerIcon } from "iconkit/icons/TruckContainerIcon";
import { TruckCouchIcon } from "iconkit/icons/TruckCouchIcon";
import { TruckDropletIcon } from "iconkit/icons/TruckDropletIcon";
import { TruckFieldIcon } from "iconkit/icons/TruckFieldIcon";
import { TruckFieldUnIcon } from "iconkit/icons/TruckFieldUnIcon";
import { TruckFireIcon } from "iconkit/icons/TruckFireIcon";
import { TruckFlatbedIcon } from "iconkit/icons/TruckFlatbedIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TruckContainerEmptyIcon": TruckContainerEmptyIcon,
  "TruckContainerIcon": TruckContainerIcon,
  "TruckCouchIcon": TruckCouchIcon,
  "TruckDropletIcon": TruckDropletIcon,
  "TruckFieldIcon": TruckFieldIcon,
  "TruckFieldUnIcon": TruckFieldUnIcon,
  "TruckFireIcon": TruckFireIcon,
  "TruckFlatbedIcon": TruckFlatbedIcon,
};
