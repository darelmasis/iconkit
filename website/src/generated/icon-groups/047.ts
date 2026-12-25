import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BedBunkIcon } from "iconkit/icons/BedBunkIcon";
import { BedEmptyIcon } from "iconkit/icons/BedEmptyIcon";
import { BedIcon } from "iconkit/icons/BedIcon";
import { BedPulseIcon } from "iconkit/icons/BedPulseIcon";
import { BeeIcon } from "iconkit/icons/BeeIcon";
import { BeerFoamIcon } from "iconkit/icons/BeerFoamIcon";
import { BeerIcon } from "iconkit/icons/BeerIcon";
import { BehanceIcon } from "iconkit/icons/BehanceIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BedBunkIcon": BedBunkIcon,
  "BedEmptyIcon": BedEmptyIcon,
  "BedIcon": BedIcon,
  "BedPulseIcon": BedPulseIcon,
  "BeeIcon": BeeIcon,
  "BeerFoamIcon": BeerFoamIcon,
  "BeerIcon": BeerIcon,
  "BehanceIcon": BehanceIcon,
};
