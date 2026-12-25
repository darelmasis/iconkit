import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { RightToBracketIcon } from "iconkit/icons/RightToBracketIcon";
import { RightToDottedLineIcon } from "iconkit/icons/RightToDottedLineIcon";
import { RingDiamondIcon } from "iconkit/icons/RingDiamondIcon";
import { RingIcon } from "iconkit/icons/RingIcon";
import { RingsWeddingIcon } from "iconkit/icons/RingsWeddingIcon";
import { RoadBarrierIcon } from "iconkit/icons/RoadBarrierIcon";
import { RoadBridgeIcon } from "iconkit/icons/RoadBridgeIcon";
import { RoadCircleCheckIcon } from "iconkit/icons/RoadCircleCheckIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "RightToBracketIcon": RightToBracketIcon,
  "RightToDottedLineIcon": RightToDottedLineIcon,
  "RingDiamondIcon": RingDiamondIcon,
  "RingIcon": RingIcon,
  "RingsWeddingIcon": RingsWeddingIcon,
  "RoadBarrierIcon": RoadBarrierIcon,
  "RoadBridgeIcon": RoadBridgeIcon,
  "RoadCircleCheckIcon": RoadCircleCheckIcon,
};
