import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FaceSmileHeartsIcon } from "iconkit/icons/FaceSmileHeartsIcon";
import { FaceSmileHornsIcon } from "iconkit/icons/FaceSmileHornsIcon";
import { FaceSmileIcon } from "iconkit/icons/FaceSmileIcon";
import { FaceSmilePlusIcon } from "iconkit/icons/FaceSmilePlusIcon";
import { FaceSmileRelaxedIcon } from "iconkit/icons/FaceSmileRelaxedIcon";
import { FaceSmileTearIcon } from "iconkit/icons/FaceSmileTearIcon";
import { FaceSmileTongueIcon } from "iconkit/icons/FaceSmileTongueIcon";
import { FaceSmileUpsideDownIcon } from "iconkit/icons/FaceSmileUpsideDownIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FaceSmileHeartsIcon": FaceSmileHeartsIcon,
  "FaceSmileHornsIcon": FaceSmileHornsIcon,
  "FaceSmileIcon": FaceSmileIcon,
  "FaceSmilePlusIcon": FaceSmilePlusIcon,
  "FaceSmileRelaxedIcon": FaceSmileRelaxedIcon,
  "FaceSmileTearIcon": FaceSmileTearIcon,
  "FaceSmileTongueIcon": FaceSmileTongueIcon,
  "FaceSmileUpsideDownIcon": FaceSmileUpsideDownIcon,
};
