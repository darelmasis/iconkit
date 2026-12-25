import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FaceHoldingBackTearsIcon } from "iconkit/icons/FaceHoldingBackTearsIcon";
import { FaceHushedIcon } from "iconkit/icons/FaceHushedIcon";
import { FaceIciclesIcon } from "iconkit/icons/FaceIciclesIcon";
import { FaceKissBeamIcon } from "iconkit/icons/FaceKissBeamIcon";
import { FaceKissClosedEyesIcon } from "iconkit/icons/FaceKissClosedEyesIcon";
import { FaceKissIcon } from "iconkit/icons/FaceKissIcon";
import { FaceKissWinkHeartIcon } from "iconkit/icons/FaceKissWinkHeartIcon";
import { FaceLaughBeamIcon } from "iconkit/icons/FaceLaughBeamIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FaceHoldingBackTearsIcon": FaceHoldingBackTearsIcon,
  "FaceHushedIcon": FaceHushedIcon,
  "FaceIciclesIcon": FaceIciclesIcon,
  "FaceKissBeamIcon": FaceKissBeamIcon,
  "FaceKissClosedEyesIcon": FaceKissClosedEyesIcon,
  "FaceKissIcon": FaceKissIcon,
  "FaceKissWinkHeartIcon": FaceKissWinkHeartIcon,
  "FaceLaughBeamIcon": FaceLaughBeamIcon,
};
