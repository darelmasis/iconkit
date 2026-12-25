import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FaceFearfulIcon } from "iconkit/icons/FaceFearfulIcon";
import { FaceFlushedIcon } from "iconkit/icons/FaceFlushedIcon";
import { FaceFrownIcon } from "iconkit/icons/FaceFrownIcon";
import { FaceFrownOpenIcon } from "iconkit/icons/FaceFrownOpenIcon";
import { FaceFrownSlightIcon } from "iconkit/icons/FaceFrownSlightIcon";
import { FaceGlassesIcon } from "iconkit/icons/FaceGlassesIcon";
import { FaceGrimaceIcon } from "iconkit/icons/FaceGrimaceIcon";
import { FaceGrinBeamIcon } from "iconkit/icons/FaceGrinBeamIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FaceFearfulIcon": FaceFearfulIcon,
  "FaceFlushedIcon": FaceFlushedIcon,
  "FaceFrownIcon": FaceFrownIcon,
  "FaceFrownOpenIcon": FaceFrownOpenIcon,
  "FaceFrownSlightIcon": FaceFrownSlightIcon,
  "FaceGlassesIcon": FaceGlassesIcon,
  "FaceGrimaceIcon": FaceGrimaceIcon,
  "FaceGrinBeamIcon": FaceGrinBeamIcon,
};
