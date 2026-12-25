import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LightSwitchOffIcon } from "iconkit/icons/LightSwitchOffIcon";
import { LightSwitchOnIcon } from "iconkit/icons/LightSwitchOnIcon";
import { LightbulbCflIcon } from "iconkit/icons/LightbulbCflIcon";
import { LightbulbCflOnIcon } from "iconkit/icons/LightbulbCflOnIcon";
import { LightbulbDollarIcon } from "iconkit/icons/LightbulbDollarIcon";
import { LightbulbExclamationIcon } from "iconkit/icons/LightbulbExclamationIcon";
import { LightbulbExclamationOnIcon } from "iconkit/icons/LightbulbExclamationOnIcon";
import { LightbulbGearIcon } from "iconkit/icons/LightbulbGearIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LightSwitchOffIcon": LightSwitchOffIcon,
  "LightSwitchOnIcon": LightSwitchOnIcon,
  "LightbulbCflIcon": LightbulbCflIcon,
  "LightbulbCflOnIcon": LightbulbCflOnIcon,
  "LightbulbDollarIcon": LightbulbDollarIcon,
  "LightbulbExclamationIcon": LightbulbExclamationIcon,
  "LightbulbExclamationOnIcon": LightbulbExclamationOnIcon,
  "LightbulbGearIcon": LightbulbGearIcon,
};
