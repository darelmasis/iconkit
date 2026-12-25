import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FaceShakingHorizontalIcon } from "iconkit/icons/FaceShakingHorizontalIcon";
import { FaceShakingIcon } from "iconkit/icons/FaceShakingIcon";
import { FaceShakingVerticalIcon } from "iconkit/icons/FaceShakingVerticalIcon";
import { FaceShushIcon } from "iconkit/icons/FaceShushIcon";
import { FaceSleepingIcon } from "iconkit/icons/FaceSleepingIcon";
import { FaceSleepyIcon } from "iconkit/icons/FaceSleepyIcon";
import { FaceSmileBeamIcon } from "iconkit/icons/FaceSmileBeamIcon";
import { FaceSmileHaloIcon } from "iconkit/icons/FaceSmileHaloIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FaceShakingHorizontalIcon": FaceShakingHorizontalIcon,
  "FaceShakingIcon": FaceShakingIcon,
  "FaceShakingVerticalIcon": FaceShakingVerticalIcon,
  "FaceShushIcon": FaceShushIcon,
  "FaceSleepingIcon": FaceSleepingIcon,
  "FaceSleepyIcon": FaceSleepyIcon,
  "FaceSmileBeamIcon": FaceSmileBeamIcon,
  "FaceSmileHaloIcon": FaceSmileHaloIcon,
};
