import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FaceSmileWinkIcon } from "iconkit/icons/FaceSmileWinkIcon";
import { FaceSmilingHandsIcon } from "iconkit/icons/FaceSmilingHandsIcon";
import { FaceSmirkingIcon } from "iconkit/icons/FaceSmirkingIcon";
import { FaceSpiralEyesIcon } from "iconkit/icons/FaceSpiralEyesIcon";
import { FaceSunglassesIcon } from "iconkit/icons/FaceSunglassesIcon";
import { FaceSurpriseIcon } from "iconkit/icons/FaceSurpriseIcon";
import { FaceSwearIcon } from "iconkit/icons/FaceSwearIcon";
import { FaceThermometerIcon } from "iconkit/icons/FaceThermometerIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FaceSmileWinkIcon": FaceSmileWinkIcon,
  "FaceSmilingHandsIcon": FaceSmilingHandsIcon,
  "FaceSmirkingIcon": FaceSmirkingIcon,
  "FaceSpiralEyesIcon": FaceSpiralEyesIcon,
  "FaceSunglassesIcon": FaceSunglassesIcon,
  "FaceSurpriseIcon": FaceSurpriseIcon,
  "FaceSwearIcon": FaceSwearIcon,
  "FaceThermometerIcon": FaceThermometerIcon,
};
