import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SlidersUpIcon } from "iconkit/icons/SlidersUpIcon";
import { SlidersVSquareIcon } from "iconkit/icons/SlidersVSquareIcon";
import { SlideshareIcon } from "iconkit/icons/SlideshareIcon";
import { SlotMachineIcon } from "iconkit/icons/SlotMachineIcon";
import { SmogIcon } from "iconkit/icons/SmogIcon";
import { SmokeIcon } from "iconkit/icons/SmokeIcon";
import { SmokingIcon } from "iconkit/icons/SmokingIcon";
import { SnakeIcon } from "iconkit/icons/SnakeIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SlidersUpIcon": SlidersUpIcon,
  "SlidersVSquareIcon": SlidersVSquareIcon,
  "SlideshareIcon": SlideshareIcon,
  "SlotMachineIcon": SlotMachineIcon,
  "SmogIcon": SmogIcon,
  "SmokeIcon": SmokeIcon,
  "SmokingIcon": SmokingIcon,
  "SnakeIcon": SnakeIcon,
};
