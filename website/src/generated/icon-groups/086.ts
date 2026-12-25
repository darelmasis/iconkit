import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CameraSlashIcon } from "iconkit/icons/CameraSlashIcon";
import { CameraViewfinderIcon } from "iconkit/icons/CameraViewfinderIcon";
import { CameraWebIcon } from "iconkit/icons/CameraWebIcon";
import { CameraWebSlashIcon } from "iconkit/icons/CameraWebSlashIcon";
import { CampfireIcon } from "iconkit/icons/CampfireIcon";
import { CampgroundIcon } from "iconkit/icons/CampgroundIcon";
import { CanFoodIcon } from "iconkit/icons/CanFoodIcon";
import { CanadianMapleLeafIcon } from "iconkit/icons/CanadianMapleLeafIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CameraSlashIcon": CameraSlashIcon,
  "CameraViewfinderIcon": CameraViewfinderIcon,
  "CameraWebIcon": CameraWebIcon,
  "CameraWebSlashIcon": CameraWebSlashIcon,
  "CampfireIcon": CampfireIcon,
  "CampgroundIcon": CampgroundIcon,
  "CanFoodIcon": CanFoodIcon,
  "CanadianMapleLeafIcon": CanadianMapleLeafIcon,
};
