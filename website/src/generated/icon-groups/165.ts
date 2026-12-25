import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CurrencySignIcon } from "iconkit/icons/CurrencySignIcon";
import { CustardIcon } from "iconkit/icons/CustardIcon";
import { CutIcon } from "iconkit/icons/CutIcon";
import { CutleryIcon } from "iconkit/icons/CutleryIcon";
import { CuttlefishIcon } from "iconkit/icons/CuttlefishIcon";
import { DAndDBeyondIcon } from "iconkit/icons/DAndDBeyondIcon";
import { DAndDIcon } from "iconkit/icons/DAndDIcon";
import { DIcon } from "iconkit/icons/DIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CurrencySignIcon": CurrencySignIcon,
  "CustardIcon": CustardIcon,
  "CutIcon": CutIcon,
  "CutleryIcon": CutleryIcon,
  "CuttlefishIcon": CuttlefishIcon,
  "DAndDBeyondIcon": DAndDBeyondIcon,
  "DAndDIcon": DAndDIcon,
  "DIcon": DIcon,
};
