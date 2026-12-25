import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LinodeIcon } from "iconkit/icons/LinodeIcon";
import { LinuxIcon } from "iconkit/icons/LinuxIcon";
import { LipsIcon } from "iconkit/icons/LipsIcon";
import { LiraSignIcon } from "iconkit/icons/LiraSignIcon";
import { List12Icon } from "iconkit/icons/List12Icon";
import { ListAltIcon } from "iconkit/icons/ListAltIcon";
import { ListCheckIcon } from "iconkit/icons/ListCheckIcon";
import { ListDotsIcon } from "iconkit/icons/ListDotsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LinodeIcon": LinodeIcon,
  "LinuxIcon": LinuxIcon,
  "LipsIcon": LipsIcon,
  "LiraSignIcon": LiraSignIcon,
  "List12Icon": List12Icon,
  "ListAltIcon": ListAltIcon,
  "ListCheckIcon": ListCheckIcon,
  "ListDotsIcon": ListDotsIcon,
};
