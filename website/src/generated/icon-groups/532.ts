import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { WaveTriangleIcon } from "iconkit/icons/WaveTriangleIcon";
import { WaveformIcon } from "iconkit/icons/WaveformIcon";
import { WaveformLinesIcon } from "iconkit/icons/WaveformLinesIcon";
import { WavesSineIcon } from "iconkit/icons/WavesSineIcon";
import { WazeIcon } from "iconkit/icons/WazeIcon";
import { WebAwesomeIcon } from "iconkit/icons/WebAwesomeIcon";
import { WebflowIcon } from "iconkit/icons/WebflowIcon";
import { WebhookIcon } from "iconkit/icons/WebhookIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "WaveTriangleIcon": WaveTriangleIcon,
  "WaveformIcon": WaveformIcon,
  "WaveformLinesIcon": WaveformLinesIcon,
  "WavesSineIcon": WavesSineIcon,
  "WazeIcon": WazeIcon,
  "WebAwesomeIcon": WebAwesomeIcon,
  "WebflowIcon": WebflowIcon,
  "WebhookIcon": WebhookIcon,
};
