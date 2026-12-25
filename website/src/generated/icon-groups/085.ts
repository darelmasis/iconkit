import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CameraClockIcon } from "iconkit/icons/CameraClockIcon";
import { CameraHomeIcon } from "iconkit/icons/CameraHomeIcon";
import { CameraIcon } from "iconkit/icons/CameraIcon";
import { CameraMovieIcon } from "iconkit/icons/CameraMovieIcon";
import { CameraPolaroidIcon } from "iconkit/icons/CameraPolaroidIcon";
import { CameraRetroIcon } from "iconkit/icons/CameraRetroIcon";
import { CameraRotateIcon } from "iconkit/icons/CameraRotateIcon";
import { CameraShutterIcon } from "iconkit/icons/CameraShutterIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CameraClockIcon": CameraClockIcon,
  "CameraHomeIcon": CameraHomeIcon,
  "CameraIcon": CameraIcon,
  "CameraMovieIcon": CameraMovieIcon,
  "CameraPolaroidIcon": CameraPolaroidIcon,
  "CameraRetroIcon": CameraRetroIcon,
  "CameraRotateIcon": CameraRotateIcon,
  "CameraShutterIcon": CameraShutterIcon,
};
