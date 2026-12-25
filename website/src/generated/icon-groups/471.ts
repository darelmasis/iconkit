import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TableCellsLargeIcon } from "iconkit/icons/TableCellsLargeIcon";
import { TableCellsLockIcon } from "iconkit/icons/TableCellsLockIcon";
import { TableCellsMergeIcon } from "iconkit/icons/TableCellsMergeIcon";
import { TableCellsRowLockIcon } from "iconkit/icons/TableCellsRowLockIcon";
import { TableCellsRowUnlockIcon } from "iconkit/icons/TableCellsRowUnlockIcon";
import { TableCellsRowsIcon } from "iconkit/icons/TableCellsRowsIcon";
import { TableCellsSplitIcon } from "iconkit/icons/TableCellsSplitIcon";
import { TableCellsUnlockIcon } from "iconkit/icons/TableCellsUnlockIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TableCellsLargeIcon": TableCellsLargeIcon,
  "TableCellsLockIcon": TableCellsLockIcon,
  "TableCellsMergeIcon": TableCellsMergeIcon,
  "TableCellsRowLockIcon": TableCellsRowLockIcon,
  "TableCellsRowUnlockIcon": TableCellsRowUnlockIcon,
  "TableCellsRowsIcon": TableCellsRowsIcon,
  "TableCellsSplitIcon": TableCellsSplitIcon,
  "TableCellsUnlockIcon": TableCellsUnlockIcon,
};
