import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DuolingoIcon } from "iconkit/icons/DuolingoIcon";
import { DyalogIcon } from "iconkit/icons/DyalogIcon";
import { EIcon } from "iconkit/icons/EIcon";
import { EarCircleCheckmarkIcon } from "iconkit/icons/EarCircleCheckmarkIcon";
import { EarIcon } from "iconkit/icons/EarIcon";
import { EarMuffsIcon } from "iconkit/icons/EarMuffsIcon";
import { EarTriangleExclamationIcon } from "iconkit/icons/EarTriangleExclamationIcon";
import { EarWaveformIcon } from "iconkit/icons/EarWaveformIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DuolingoIcon": DuolingoIcon,
  "DyalogIcon": DyalogIcon,
  "EIcon": EIcon,
  "EarCircleCheckmarkIcon": EarCircleCheckmarkIcon,
  "EarIcon": EarIcon,
  "EarMuffsIcon": EarMuffsIcon,
  "EarTriangleExclamationIcon": EarTriangleExclamationIcon,
  "EarWaveformIcon": EarWaveformIcon,
};
