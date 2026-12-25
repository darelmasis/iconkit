import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { EyeIcon } from "iconkit/icons/EyeIcon";
import { EyeLowVisionIcon } from "iconkit/icons/EyeLowVisionIcon";
import { EyeSlashIcon } from "iconkit/icons/EyeSlashIcon";
import { EyesIcon } from "iconkit/icons/EyesIcon";
import { FIcon } from "iconkit/icons/FIcon";
import { FaceAngryHornsIcon } from "iconkit/icons/FaceAngryHornsIcon";
import { FaceAnguishedIcon } from "iconkit/icons/FaceAnguishedIcon";
import { FaceAnxiousSweatIcon } from "iconkit/icons/FaceAnxiousSweatIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "EyeIcon": EyeIcon,
  "EyeLowVisionIcon": EyeLowVisionIcon,
  "EyeSlashIcon": EyeSlashIcon,
  "EyesIcon": EyesIcon,
  "FIcon": FIcon,
  "FaceAngryHornsIcon": FaceAngryHornsIcon,
  "FaceAnguishedIcon": FaceAnguishedIcon,
  "FaceAnxiousSweatIcon": FaceAnxiousSweatIcon,
};
