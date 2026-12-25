import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TabletIcon } from "iconkit/icons/TabletIcon";
import { TabletRuggedIcon } from "iconkit/icons/TabletRuggedIcon";
import { TabletsIcon } from "iconkit/icons/TabletsIcon";
import { TacoIcon } from "iconkit/icons/TacoIcon";
import { TagIcon } from "iconkit/icons/TagIcon";
import { TagsIcon } from "iconkit/icons/TagsIcon";
import { TailwindCssIcon } from "iconkit/icons/TailwindCssIcon";
import { Tally1Icon } from "iconkit/icons/Tally1Icon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TabletIcon": TabletIcon,
  "TabletRuggedIcon": TabletRuggedIcon,
  "TabletsIcon": TabletsIcon,
  "TacoIcon": TacoIcon,
  "TagIcon": TagIcon,
  "TagsIcon": TagsIcon,
  "TailwindCssIcon": TailwindCssIcon,
  "Tally1Icon": Tally1Icon,
};
