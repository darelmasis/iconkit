import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { WindowsIcon } from "iconkit/icons/WindowsIcon";
import { WindsockIcon } from "iconkit/icons/WindsockIcon";
import { WineBottleIcon } from "iconkit/icons/WineBottleIcon";
import { WineGlassAltIcon } from "iconkit/icons/WineGlassAltIcon";
import { WineGlassIcon } from "iconkit/icons/WineGlassIcon";
import { WirelessIcon } from "iconkit/icons/WirelessIcon";
import { WirsindhandwerkIcon } from "iconkit/icons/WirsindhandwerkIcon";
import { WixIcon } from "iconkit/icons/WixIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "WindowsIcon": WindowsIcon,
  "WindsockIcon": WindsockIcon,
  "WineBottleIcon": WineBottleIcon,
  "WineGlassAltIcon": WineGlassAltIcon,
  "WineGlassIcon": WineGlassIcon,
  "WirelessIcon": WirelessIcon,
  "WirsindhandwerkIcon": WirsindhandwerkIcon,
  "WixIcon": WixIcon,
};
