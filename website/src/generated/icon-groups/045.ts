import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BasketballHoopIcon } from "iconkit/icons/BasketballHoopIcon";
import { BasketballIcon } from "iconkit/icons/BasketballIcon";
import { BatIcon } from "iconkit/icons/BatIcon";
import { BathIcon } from "iconkit/icons/BathIcon";
import { Battery0Icon } from "iconkit/icons/Battery0Icon";
import { Battery1Icon } from "iconkit/icons/Battery1Icon";
import { Battery2Icon } from "iconkit/icons/Battery2Icon";
import { Battery3Icon } from "iconkit/icons/Battery3Icon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BasketballHoopIcon": BasketballHoopIcon,
  "BasketballIcon": BasketballIcon,
  "BatIcon": BatIcon,
  "BathIcon": BathIcon,
  "Battery0Icon": Battery0Icon,
  "Battery1Icon": Battery1Icon,
  "Battery2Icon": Battery2Icon,
  "Battery3Icon": Battery3Icon,
};
