import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BloggerBIcon } from "iconkit/icons/BloggerBIcon";
import { BloggerIcon } from "iconkit/icons/BloggerIcon";
import { BlueberriesIcon } from "iconkit/icons/BlueberriesIcon";
import { BlueskyIcon } from "iconkit/icons/BlueskyIcon";
import { BluetoothBIcon } from "iconkit/icons/BluetoothBIcon";
import { BluetoothIcon } from "iconkit/icons/BluetoothIcon";
import { BoldIcon } from "iconkit/icons/BoldIcon";
import { BoltAutoIcon } from "iconkit/icons/BoltAutoIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BloggerBIcon": BloggerBIcon,
  "BloggerIcon": BloggerIcon,
  "BlueberriesIcon": BlueberriesIcon,
  "BlueskyIcon": BlueskyIcon,
  "BluetoothBIcon": BluetoothBIcon,
  "BluetoothIcon": BluetoothIcon,
  "BoldIcon": BoldIcon,
  "BoltAutoIcon": BoltAutoIcon,
};
