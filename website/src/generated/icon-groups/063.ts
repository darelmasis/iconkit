import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BottleBabyIcon } from "iconkit/icons/BottleBabyIcon";
import { BottleDropletIcon } from "iconkit/icons/BottleDropletIcon";
import { BottleWaterIcon } from "iconkit/icons/BottleWaterIcon";
import { BowArcheryIcon } from "iconkit/icons/BowArcheryIcon";
import { BowArrowIcon } from "iconkit/icons/BowArrowIcon";
import { BowlChopsticksIcon } from "iconkit/icons/BowlChopsticksIcon";
import { BowlChopsticksNoodlesIcon } from "iconkit/icons/BowlChopsticksNoodlesIcon";
import { BowlFoodIcon } from "iconkit/icons/BowlFoodIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BottleBabyIcon": BottleBabyIcon,
  "BottleDropletIcon": BottleDropletIcon,
  "BottleWaterIcon": BottleWaterIcon,
  "BowArcheryIcon": BowArcheryIcon,
  "BowArrowIcon": BowArrowIcon,
  "BowlChopsticksIcon": BowlChopsticksIcon,
  "BowlChopsticksNoodlesIcon": BowlChopsticksNoodlesIcon,
  "BowlFoodIcon": BowlFoodIcon,
};
