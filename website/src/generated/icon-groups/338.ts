import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MoonStarsIcon } from "iconkit/icons/MoonStarsIcon";
import { MoonWaningCrescentIcon } from "iconkit/icons/MoonWaningCrescentIcon";
import { MoonWaningCrescentInverseIcon } from "iconkit/icons/MoonWaningCrescentInverseIcon";
import { MoonWaningGibbousIcon } from "iconkit/icons/MoonWaningGibbousIcon";
import { MoonWaningGibbousInverseIcon } from "iconkit/icons/MoonWaningGibbousInverseIcon";
import { MopedIcon } from "iconkit/icons/MopedIcon";
import { MortarPestleIcon } from "iconkit/icons/MortarPestleIcon";
import { MosqueIcon } from "iconkit/icons/MosqueIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MoonStarsIcon": MoonStarsIcon,
  "MoonWaningCrescentIcon": MoonWaningCrescentIcon,
  "MoonWaningCrescentInverseIcon": MoonWaningCrescentInverseIcon,
  "MoonWaningGibbousIcon": MoonWaningGibbousIcon,
  "MoonWaningGibbousInverseIcon": MoonWaningGibbousInverseIcon,
  "MopedIcon": MopedIcon,
  "MortarPestleIcon": MortarPestleIcon,
  "MosqueIcon": MosqueIcon,
};
