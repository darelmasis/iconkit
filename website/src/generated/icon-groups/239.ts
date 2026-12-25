import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GameConsoleHandheldIcon } from "iconkit/icons/GameConsoleHandheldIcon";
import { GamepadAltIcon } from "iconkit/icons/GamepadAltIcon";
import { GamepadIcon } from "iconkit/icons/GamepadIcon";
import { GarageCarIcon } from "iconkit/icons/GarageCarIcon";
import { GarageEmptyIcon } from "iconkit/icons/GarageEmptyIcon";
import { GarageIcon } from "iconkit/icons/GarageIcon";
import { GarageOpenIcon } from "iconkit/icons/GarageOpenIcon";
import { GarlicIcon } from "iconkit/icons/GarlicIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GameConsoleHandheldIcon": GameConsoleHandheldIcon,
  "GamepadAltIcon": GamepadAltIcon,
  "GamepadIcon": GamepadIcon,
  "GarageCarIcon": GarageCarIcon,
  "GarageEmptyIcon": GarageEmptyIcon,
  "GarageIcon": GarageIcon,
  "GarageOpenIcon": GarageOpenIcon,
  "GarlicIcon": GarlicIcon,
};
