import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FaceAstonishedIcon } from "iconkit/icons/FaceAstonishedIcon";
import { FaceAwesomeIcon } from "iconkit/icons/FaceAwesomeIcon";
import { FaceBeamHandOverMouthIcon } from "iconkit/icons/FaceBeamHandOverMouthIcon";
import { FaceCloudsIcon } from "iconkit/icons/FaceCloudsIcon";
import { FaceConfoundedIcon } from "iconkit/icons/FaceConfoundedIcon";
import { FaceConfusedIcon } from "iconkit/icons/FaceConfusedIcon";
import { FaceCowboyHatIcon } from "iconkit/icons/FaceCowboyHatIcon";
import { FaceDiagonalMouthIcon } from "iconkit/icons/FaceDiagonalMouthIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FaceAstonishedIcon": FaceAstonishedIcon,
  "FaceAwesomeIcon": FaceAwesomeIcon,
  "FaceBeamHandOverMouthIcon": FaceBeamHandOverMouthIcon,
  "FaceCloudsIcon": FaceCloudsIcon,
  "FaceConfoundedIcon": FaceConfoundedIcon,
  "FaceConfusedIcon": FaceConfusedIcon,
  "FaceCowboyHatIcon": FaceCowboyHatIcon,
  "FaceDiagonalMouthIcon": FaceDiagonalMouthIcon,
};
