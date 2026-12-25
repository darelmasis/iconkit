import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CircleWIcon } from "iconkit/icons/CircleWIcon";
import { CircleWaveformLinesIcon } from "iconkit/icons/CircleWaveformLinesIcon";
import { CircleWifiCircleWifiIcon } from "iconkit/icons/CircleWifiCircleWifiIcon";
import { CircleWifiIcon } from "iconkit/icons/CircleWifiIcon";
import { CircleWonIcon } from "iconkit/icons/CircleWonIcon";
import { CircleXIcon } from "iconkit/icons/CircleXIcon";
import { CircleXmarkIcon } from "iconkit/icons/CircleXmarkIcon";
import { CircleYIcon } from "iconkit/icons/CircleYIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CircleWIcon": CircleWIcon,
  "CircleWaveformLinesIcon": CircleWaveformLinesIcon,
  "CircleWifiCircleWifiIcon": CircleWifiCircleWifiIcon,
  "CircleWifiIcon": CircleWifiIcon,
  "CircleWonIcon": CircleWonIcon,
  "CircleXIcon": CircleXIcon,
  "CircleXmarkIcon": CircleXmarkIcon,
  "CircleYIcon": CircleYIcon,
};
