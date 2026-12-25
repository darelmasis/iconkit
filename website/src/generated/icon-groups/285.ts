import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { Icon4Icon } from "iconkit/icons/Icon4Icon";
import { Icon500pxIcon } from "iconkit/icons/Icon500pxIcon";
import { Icon5Icon } from "iconkit/icons/Icon5Icon";
import { Icon6Icon } from "iconkit/icons/Icon6Icon";
import { Icon7Icon } from "iconkit/icons/Icon7Icon";
import { Icon8Icon } from "iconkit/icons/Icon8Icon";
import { Icon9Icon } from "iconkit/icons/Icon9Icon";
import { IconsAltIcon } from "iconkit/icons/IconsAltIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "Icon4Icon": Icon4Icon,
  "Icon500pxIcon": Icon500pxIcon,
  "Icon5Icon": Icon5Icon,
  "Icon6Icon": Icon6Icon,
  "Icon7Icon": Icon7Icon,
  "Icon8Icon": Icon8Icon,
  "Icon9Icon": Icon9Icon,
  "IconsAltIcon": IconsAltIcon,
};
