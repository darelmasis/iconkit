import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DressIcon } from "iconkit/icons/DressIcon";
import { DresserIcon } from "iconkit/icons/DresserIcon";
import { DribbbleIcon } from "iconkit/icons/DribbbleIcon";
import { DribbbleSquareIcon } from "iconkit/icons/DribbbleSquareIcon";
import { DriversLicenseIcon } from "iconkit/icons/DriversLicenseIcon";
import { DroneAltIcon } from "iconkit/icons/DroneAltIcon";
import { DroneIcon } from "iconkit/icons/DroneIcon";
import { DropboxIcon } from "iconkit/icons/DropboxIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DressIcon": DressIcon,
  "DresserIcon": DresserIcon,
  "DribbbleIcon": DribbbleIcon,
  "DribbbleSquareIcon": DribbbleSquareIcon,
  "DriversLicenseIcon": DriversLicenseIcon,
  "DroneAltIcon": DroneAltIcon,
  "DroneIcon": DroneIcon,
  "DropboxIcon": DropboxIcon,
};
