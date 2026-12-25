import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PalfedIcon } from "iconkit/icons/PalfedIcon";
import { PalletBoxIcon } from "iconkit/icons/PalletBoxIcon";
import { PalletIcon } from "iconkit/icons/PalletIcon";
import { PanFoodIcon } from "iconkit/icons/PanFoodIcon";
import { PanFryingIcon } from "iconkit/icons/PanFryingIcon";
import { PancakesIcon } from "iconkit/icons/PancakesIcon";
import { PandoraIcon } from "iconkit/icons/PandoraIcon";
import { PanelEwsIcon } from "iconkit/icons/PanelEwsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PalfedIcon": PalfedIcon,
  "PalletBoxIcon": PalletBoxIcon,
  "PalletIcon": PalletIcon,
  "PanFoodIcon": PanFoodIcon,
  "PanFryingIcon": PanFryingIcon,
  "PancakesIcon": PancakesIcon,
  "PandoraIcon": PandoraIcon,
  "PanelEwsIcon": PanelEwsIcon,
};
