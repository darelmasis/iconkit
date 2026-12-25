import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SlashForwardIcon } from "iconkit/icons/SlashForwardIcon";
import { SlashIcon } from "iconkit/icons/SlashIcon";
import { SleighIcon } from "iconkit/icons/SleighIcon";
import { SliderCircleIcon } from "iconkit/icons/SliderCircleIcon";
import { SliderIcon } from "iconkit/icons/SliderIcon";
import { SlidersHSquareIcon } from "iconkit/icons/SlidersHSquareIcon";
import { SlidersIcon } from "iconkit/icons/SlidersIcon";
import { SlidersSimpleIcon } from "iconkit/icons/SlidersSimpleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SlashForwardIcon": SlashForwardIcon,
  "SlashIcon": SlashIcon,
  "SleighIcon": SleighIcon,
  "SliderCircleIcon": SliderCircleIcon,
  "SliderIcon": SliderIcon,
  "SlidersHSquareIcon": SlidersHSquareIcon,
  "SlidersIcon": SlidersIcon,
  "SlidersSimpleIcon": SlidersSimpleIcon,
};
