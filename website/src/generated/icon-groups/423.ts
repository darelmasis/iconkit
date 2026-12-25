import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ShishKebabIcon } from "iconkit/icons/ShishKebabIcon";
import { ShoeIcon } from "iconkit/icons/ShoeIcon";
import { ShoePrintsIcon } from "iconkit/icons/ShoePrintsIcon";
import { ShoelaceIcon } from "iconkit/icons/ShoelaceIcon";
import { Shop24Icon } from "iconkit/icons/Shop24Icon";
import { ShopIcon } from "iconkit/icons/ShopIcon";
import { ShopLockIcon } from "iconkit/icons/ShopLockIcon";
import { ShopSlashIcon } from "iconkit/icons/ShopSlashIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ShishKebabIcon": ShishKebabIcon,
  "ShoeIcon": ShoeIcon,
  "ShoePrintsIcon": ShoePrintsIcon,
  "ShoelaceIcon": ShoelaceIcon,
  "Shop24Icon": Shop24Icon,
  "ShopIcon": ShopIcon,
  "ShopLockIcon": ShopLockIcon,
  "ShopSlashIcon": ShopSlashIcon,
};
