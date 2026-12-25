import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FaceDisappointedIcon } from "iconkit/icons/FaceDisappointedIcon";
import { FaceDisguiseIcon } from "iconkit/icons/FaceDisguiseIcon";
import { FaceDottedIcon } from "iconkit/icons/FaceDottedIcon";
import { FaceDowncastSweatIcon } from "iconkit/icons/FaceDowncastSweatIcon";
import { FaceDroolingIcon } from "iconkit/icons/FaceDroolingIcon";
import { FaceExhalingIcon } from "iconkit/icons/FaceExhalingIcon";
import { FaceExpressionlessIcon } from "iconkit/icons/FaceExpressionlessIcon";
import { FaceEyesXmarksIcon } from "iconkit/icons/FaceEyesXmarksIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FaceDisappointedIcon": FaceDisappointedIcon,
  "FaceDisguiseIcon": FaceDisguiseIcon,
  "FaceDottedIcon": FaceDottedIcon,
  "FaceDowncastSweatIcon": FaceDowncastSweatIcon,
  "FaceDroolingIcon": FaceDroolingIcon,
  "FaceExhalingIcon": FaceExhalingIcon,
  "FaceExpressionlessIcon": FaceExpressionlessIcon,
  "FaceEyesXmarksIcon": FaceEyesXmarksIcon,
};
