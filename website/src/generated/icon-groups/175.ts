import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DiggIcon } from "iconkit/icons/DiggIcon";
import { DiggingIcon } from "iconkit/icons/DiggingIcon";
import { DigitalOceanIcon } from "iconkit/icons/DigitalOceanIcon";
import { DigitalTachographIcon } from "iconkit/icons/DigitalTachographIcon";
import { DinosaurIcon } from "iconkit/icons/DinosaurIcon";
import { DiplomaIcon } from "iconkit/icons/DiplomaIcon";
import { DirectionLeftRightIcon } from "iconkit/icons/DirectionLeftRightIcon";
import { DirectionUpDownIcon } from "iconkit/icons/DirectionUpDownIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DiggIcon": DiggIcon,
  "DiggingIcon": DiggingIcon,
  "DigitalOceanIcon": DigitalOceanIcon,
  "DigitalTachographIcon": DigitalTachographIcon,
  "DinosaurIcon": DinosaurIcon,
  "DiplomaIcon": DiplomaIcon,
  "DirectionLeftRightIcon": DirectionLeftRightIcon,
  "DirectionUpDownIcon": DirectionUpDownIcon,
};
