import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MouseFieldIcon } from "iconkit/icons/MouseFieldIcon";
import { Mp3PlayerIcon } from "iconkit/icons/Mp3PlayerIcon";
import { MugHotIcon } from "iconkit/icons/MugHotIcon";
import { MugIcon } from "iconkit/icons/MugIcon";
import { MugMarshmallowsIcon } from "iconkit/icons/MugMarshmallowsIcon";
import { MugTeaIcon } from "iconkit/icons/MugTeaIcon";
import { MugTeaSaucerIcon } from "iconkit/icons/MugTeaSaucerIcon";
import { MushroomIcon } from "iconkit/icons/MushroomIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MouseFieldIcon": MouseFieldIcon,
  "Mp3PlayerIcon": Mp3PlayerIcon,
  "MugHotIcon": MugHotIcon,
  "MugIcon": MugIcon,
  "MugMarshmallowsIcon": MugMarshmallowsIcon,
  "MugTeaIcon": MugTeaIcon,
  "MugTeaSaucerIcon": MugTeaSaucerIcon,
  "MushroomIcon": MushroomIcon,
};
