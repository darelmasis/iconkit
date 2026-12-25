import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SprinklerIcon } from "iconkit/icons/SprinklerIcon";
import { Square0Icon } from "iconkit/icons/Square0Icon";
import { Square1Icon } from "iconkit/icons/Square1Icon";
import { Square2Icon } from "iconkit/icons/Square2Icon";
import { Square3Icon } from "iconkit/icons/Square3Icon";
import { Square4Icon } from "iconkit/icons/Square4Icon";
import { Square5Icon } from "iconkit/icons/Square5Icon";
import { Square6Icon } from "iconkit/icons/Square6Icon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SprinklerIcon": SprinklerIcon,
  "Square0Icon": Square0Icon,
  "Square1Icon": Square1Icon,
  "Square2Icon": Square2Icon,
  "Square3Icon": Square3Icon,
  "Square4Icon": Square4Icon,
  "Square5Icon": Square5Icon,
  "Square6Icon": Square6Icon,
};
