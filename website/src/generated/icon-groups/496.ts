import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TreeChristmasIcon } from "iconkit/icons/TreeChristmasIcon";
import { TreeCityIcon } from "iconkit/icons/TreeCityIcon";
import { TreeDecoratedIcon } from "iconkit/icons/TreeDecoratedIcon";
import { TreeIcon } from "iconkit/icons/TreeIcon";
import { TreeLargeIcon } from "iconkit/icons/TreeLargeIcon";
import { TreePalmIcon } from "iconkit/icons/TreePalmIcon";
import { TreesIcon } from "iconkit/icons/TreesIcon";
import { TrelloIcon } from "iconkit/icons/TrelloIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TreeChristmasIcon": TreeChristmasIcon,
  "TreeCityIcon": TreeCityIcon,
  "TreeDecoratedIcon": TreeDecoratedIcon,
  "TreeIcon": TreeIcon,
  "TreeLargeIcon": TreeLargeIcon,
  "TreePalmIcon": TreePalmIcon,
  "TreesIcon": TreesIcon,
  "TrelloIcon": TrelloIcon,
};
