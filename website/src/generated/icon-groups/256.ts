import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GunSquirtIcon } from "iconkit/icons/GunSquirtIcon";
import { H1Icon } from "iconkit/icons/H1Icon";
import { H2Icon } from "iconkit/icons/H2Icon";
import { H3Icon } from "iconkit/icons/H3Icon";
import { H4Icon } from "iconkit/icons/H4Icon";
import { H5Icon } from "iconkit/icons/H5Icon";
import { H6Icon } from "iconkit/icons/H6Icon";
import { HIcon } from "iconkit/icons/HIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GunSquirtIcon": GunSquirtIcon,
  "H1Icon": H1Icon,
  "H2Icon": H2Icon,
  "H3Icon": H3Icon,
  "H4Icon": H4Icon,
  "H5Icon": H5Icon,
  "H6Icon": H6Icon,
  "HIcon": HIcon,
};
