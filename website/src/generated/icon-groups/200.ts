import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FaceGrinTongueSquintIcon } from "iconkit/icons/FaceGrinTongueSquintIcon";
import { FaceGrinTongueWinkIcon } from "iconkit/icons/FaceGrinTongueWinkIcon";
import { FaceGrinWideIcon } from "iconkit/icons/FaceGrinWideIcon";
import { FaceGrinWinkIcon } from "iconkit/icons/FaceGrinWinkIcon";
import { FaceHandOverMouthIcon } from "iconkit/icons/FaceHandOverMouthIcon";
import { FaceHandPeekingIcon } from "iconkit/icons/FaceHandPeekingIcon";
import { FaceHandYawnIcon } from "iconkit/icons/FaceHandYawnIcon";
import { FaceHeadBandageIcon } from "iconkit/icons/FaceHeadBandageIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FaceGrinTongueSquintIcon": FaceGrinTongueSquintIcon,
  "FaceGrinTongueWinkIcon": FaceGrinTongueWinkIcon,
  "FaceGrinWideIcon": FaceGrinWideIcon,
  "FaceGrinWinkIcon": FaceGrinWinkIcon,
  "FaceHandOverMouthIcon": FaceHandOverMouthIcon,
  "FaceHandPeekingIcon": FaceHandPeekingIcon,
  "FaceHandYawnIcon": FaceHandYawnIcon,
  "FaceHeadBandageIcon": FaceHeadBandageIcon,
};
