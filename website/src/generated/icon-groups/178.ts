import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DochubIcon } from "iconkit/icons/DochubIcon";
import { DockerIcon } from "iconkit/icons/DockerIcon";
import { DogIcon } from "iconkit/icons/DogIcon";
import { DogLeashedIcon } from "iconkit/icons/DogLeashedIcon";
import { DolibarrIcon } from "iconkit/icons/DolibarrIcon";
import { DollarIcon } from "iconkit/icons/DollarIcon";
import { DollarSquareIcon } from "iconkit/icons/DollarSquareIcon";
import { DollyEmptyIcon } from "iconkit/icons/DollyEmptyIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DochubIcon": DochubIcon,
  "DockerIcon": DockerIcon,
  "DogIcon": DogIcon,
  "DogLeashedIcon": DogLeashedIcon,
  "DolibarrIcon": DolibarrIcon,
  "DollarIcon": DollarIcon,
  "DollarSquareIcon": DollarSquareIcon,
  "DollyEmptyIcon": DollyEmptyIcon,
};
