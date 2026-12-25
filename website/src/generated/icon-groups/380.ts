import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PinataIcon } from "iconkit/icons/PinataIcon";
import { PinballIcon } from "iconkit/icons/PinballIcon";
import { PineappleIcon } from "iconkit/icons/PineappleIcon";
import { PingPongPaddleBallIcon } from "iconkit/icons/PingPongPaddleBallIcon";
import { PinterestIcon } from "iconkit/icons/PinterestIcon";
import { PinterestPIcon } from "iconkit/icons/PinterestPIcon";
import { PinterestSquareIcon } from "iconkit/icons/PinterestSquareIcon";
import { PipeCircleCheckIcon } from "iconkit/icons/PipeCircleCheckIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PinataIcon": PinataIcon,
  "PinballIcon": PinballIcon,
  "PineappleIcon": PineappleIcon,
  "PingPongPaddleBallIcon": PingPongPaddleBallIcon,
  "PinterestIcon": PinterestIcon,
  "PinterestPIcon": PinterestPIcon,
  "PinterestSquareIcon": PinterestSquareIcon,
  "PipeCircleCheckIcon": PipeCircleCheckIcon,
};
