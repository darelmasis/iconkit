import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FaceRaisedEyebrowIcon } from "iconkit/icons/FaceRaisedEyebrowIcon";
import { FaceRelievedIcon } from "iconkit/icons/FaceRelievedIcon";
import { FaceRollingEyesIcon } from "iconkit/icons/FaceRollingEyesIcon";
import { FaceSadCryIcon } from "iconkit/icons/FaceSadCryIcon";
import { FaceSadSweatIcon } from "iconkit/icons/FaceSadSweatIcon";
import { FaceSadTearIcon } from "iconkit/icons/FaceSadTearIcon";
import { FaceSalutingIcon } from "iconkit/icons/FaceSalutingIcon";
import { FaceScreamIcon } from "iconkit/icons/FaceScreamIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FaceRaisedEyebrowIcon": FaceRaisedEyebrowIcon,
  "FaceRelievedIcon": FaceRelievedIcon,
  "FaceRollingEyesIcon": FaceRollingEyesIcon,
  "FaceSadCryIcon": FaceSadCryIcon,
  "FaceSadSweatIcon": FaceSadSweatIcon,
  "FaceSadTearIcon": FaceSadTearIcon,
  "FaceSalutingIcon": FaceSalutingIcon,
  "FaceScreamIcon": FaceScreamIcon,
};
