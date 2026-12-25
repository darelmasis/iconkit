import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TrafficLightStopIcon } from "iconkit/icons/TrafficLightStopIcon";
import { TrailerIcon } from "iconkit/icons/TrailerIcon";
import { TrainIcon } from "iconkit/icons/TrainIcon";
import { TrainStopIcon } from "iconkit/icons/TrainStopIcon";
import { TrainTrackIcon } from "iconkit/icons/TrainTrackIcon";
import { TrainTramIcon } from "iconkit/icons/TrainTramIcon";
import { TrainTunnelIcon } from "iconkit/icons/TrainTunnelIcon";
import { TransducerIcon } from "iconkit/icons/TransducerIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TrafficLightStopIcon": TrafficLightStopIcon,
  "TrailerIcon": TrailerIcon,
  "TrainIcon": TrainIcon,
  "TrainStopIcon": TrainStopIcon,
  "TrainTrackIcon": TrainTrackIcon,
  "TrainTramIcon": TrainTramIcon,
  "TrainTunnelIcon": TrainTunnelIcon,
  "TransducerIcon": TransducerIcon,
};
