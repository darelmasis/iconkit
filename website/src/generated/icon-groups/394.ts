import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { RaccoonIcon } from "iconkit/icons/RaccoonIcon";
import { RacquetIcon } from "iconkit/icons/RacquetIcon";
import { RadarIcon } from "iconkit/icons/RadarIcon";
import { RadiationIcon } from "iconkit/icons/RadiationIcon";
import { RadioAltIcon } from "iconkit/icons/RadioAltIcon";
import { RadioIcon } from "iconkit/icons/RadioIcon";
import { RainbowHalfIcon } from "iconkit/icons/RainbowHalfIcon";
import { RainbowIcon } from "iconkit/icons/RainbowIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "RaccoonIcon": RaccoonIcon,
  "RacquetIcon": RacquetIcon,
  "RadarIcon": RadarIcon,
  "RadiationIcon": RadiationIcon,
  "RadioAltIcon": RadioAltIcon,
  "RadioIcon": RadioIcon,
  "RainbowHalfIcon": RainbowHalfIcon,
  "RainbowIcon": RainbowIcon,
};
