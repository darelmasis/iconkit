import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { RocketIcon } from "iconkit/icons/RocketIcon";
import { RocketLaunchIcon } from "iconkit/icons/RocketLaunchIcon";
import { RocketVerticalIcon } from "iconkit/icons/RocketVerticalIcon";
import { RocketchatIcon } from "iconkit/icons/RocketchatIcon";
import { RockrmsIcon } from "iconkit/icons/RockrmsIcon";
import { RodAsclepiusIcon } from "iconkit/icons/RodAsclepiusIcon";
import { RollerCoasterIcon } from "iconkit/icons/RollerCoasterIcon";
import { RorIcon } from "iconkit/icons/RorIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "RocketIcon": RocketIcon,
  "RocketLaunchIcon": RocketLaunchIcon,
  "RocketVerticalIcon": RocketVerticalIcon,
  "RocketchatIcon": RocketchatIcon,
  "RockrmsIcon": RockrmsIcon,
  "RodAsclepiusIcon": RodAsclepiusIcon,
  "RollerCoasterIcon": RollerCoasterIcon,
  "RorIcon": RorIcon,
};
