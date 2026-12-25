import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ShopifyIcon } from "iconkit/icons/ShopifyIcon";
import { ShopwareIcon } from "iconkit/icons/ShopwareIcon";
import { ShortsIcon } from "iconkit/icons/ShortsIcon";
import { ShovelIcon } from "iconkit/icons/ShovelIcon";
import { ShovelSnowIcon } from "iconkit/icons/ShovelSnowIcon";
import { ShowerAltIcon } from "iconkit/icons/ShowerAltIcon";
import { ShowerIcon } from "iconkit/icons/ShowerIcon";
import { ShredderIcon } from "iconkit/icons/ShredderIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ShopifyIcon": ShopifyIcon,
  "ShopwareIcon": ShopwareIcon,
  "ShortsIcon": ShortsIcon,
  "ShovelIcon": ShovelIcon,
  "ShovelSnowIcon": ShovelSnowIcon,
  "ShowerAltIcon": ShowerAltIcon,
  "ShowerIcon": ShowerIcon,
  "ShredderIcon": ShredderIcon,
};
