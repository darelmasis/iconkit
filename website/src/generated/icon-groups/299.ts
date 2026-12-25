import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { KitchenSetIcon } from "iconkit/icons/KitchenSetIcon";
import { KiteIcon } from "iconkit/icons/KiteIcon";
import { KiwiBirdIcon } from "iconkit/icons/KiwiBirdIcon";
import { KiwiFruitIcon } from "iconkit/icons/KiwiFruitIcon";
import { KnifeIcon } from "iconkit/icons/KnifeIcon";
import { KnifeKitchenIcon } from "iconkit/icons/KnifeKitchenIcon";
import { KoFiIcon } from "iconkit/icons/KoFiIcon";
import { KorvueIcon } from "iconkit/icons/KorvueIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "KitchenSetIcon": KitchenSetIcon,
  "KiteIcon": KiteIcon,
  "KiwiBirdIcon": KiwiBirdIcon,
  "KiwiFruitIcon": KiwiFruitIcon,
  "KnifeIcon": KnifeIcon,
  "KnifeKitchenIcon": KnifeKitchenIcon,
  "KoFiIcon": KoFiIcon,
  "KorvueIcon": KorvueIcon,
};
