import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FaceGrinBeamSweatIcon } from "iconkit/icons/FaceGrinBeamSweatIcon";
import { FaceGrinHeartsIcon } from "iconkit/icons/FaceGrinHeartsIcon";
import { FaceGrinIcon } from "iconkit/icons/FaceGrinIcon";
import { FaceGrinSquintIcon } from "iconkit/icons/FaceGrinSquintIcon";
import { FaceGrinSquintTearsIcon } from "iconkit/icons/FaceGrinSquintTearsIcon";
import { FaceGrinStarsIcon } from "iconkit/icons/FaceGrinStarsIcon";
import { FaceGrinTearsIcon } from "iconkit/icons/FaceGrinTearsIcon";
import { FaceGrinTongueIcon } from "iconkit/icons/FaceGrinTongueIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FaceGrinBeamSweatIcon": FaceGrinBeamSweatIcon,
  "FaceGrinHeartsIcon": FaceGrinHeartsIcon,
  "FaceGrinIcon": FaceGrinIcon,
  "FaceGrinSquintIcon": FaceGrinSquintIcon,
  "FaceGrinSquintTearsIcon": FaceGrinSquintTearsIcon,
  "FaceGrinStarsIcon": FaceGrinStarsIcon,
  "FaceGrinTearsIcon": FaceGrinTearsIcon,
  "FaceGrinTongueIcon": FaceGrinTongueIcon,
};
