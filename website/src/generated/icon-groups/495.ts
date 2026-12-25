import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TrashClockIcon } from "iconkit/icons/TrashClockIcon";
import { TrashIcon } from "iconkit/icons/TrashIcon";
import { TrashListIcon } from "iconkit/icons/TrashListIcon";
import { TrashPlusIcon } from "iconkit/icons/TrashPlusIcon";
import { TrashSlashIcon } from "iconkit/icons/TrashSlashIcon";
import { TrashXmarkIcon } from "iconkit/icons/TrashXmarkIcon";
import { TreasureChestIcon } from "iconkit/icons/TreasureChestIcon";
import { TreeAltIcon } from "iconkit/icons/TreeAltIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TrashClockIcon": TrashClockIcon,
  "TrashIcon": TrashIcon,
  "TrashListIcon": TrashListIcon,
  "TrashPlusIcon": TrashPlusIcon,
  "TrashSlashIcon": TrashSlashIcon,
  "TrashXmarkIcon": TrashXmarkIcon,
  "TreasureChestIcon": TreasureChestIcon,
  "TreeAltIcon": TreeAltIcon,
};
