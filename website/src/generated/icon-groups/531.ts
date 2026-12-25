import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { WaterArrowDownIcon } from "iconkit/icons/WaterArrowDownIcon";
import { WaterArrowUpIcon } from "iconkit/icons/WaterArrowUpIcon";
import { WaterIcon } from "iconkit/icons/WaterIcon";
import { WaterTempIcon } from "iconkit/icons/WaterTempIcon";
import { WatermelonSliceIcon } from "iconkit/icons/WatermelonSliceIcon";
import { WaveIcon } from "iconkit/icons/WaveIcon";
import { WaveSineIcon } from "iconkit/icons/WaveSineIcon";
import { WaveSquareIcon } from "iconkit/icons/WaveSquareIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "WaterArrowDownIcon": WaterArrowDownIcon,
  "WaterArrowUpIcon": WaterArrowUpIcon,
  "WaterIcon": WaterIcon,
  "WaterTempIcon": WaterTempIcon,
  "WatermelonSliceIcon": WatermelonSliceIcon,
  "WaveIcon": WaveIcon,
  "WaveSineIcon": WaveSineIcon,
  "WaveSquareIcon": WaveSquareIcon,
};
