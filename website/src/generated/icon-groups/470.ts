import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TableBarIcon } from "iconkit/icons/TableBarIcon";
import { TableCellsColumnLockIcon } from "iconkit/icons/TableCellsColumnLockIcon";
import { TableCellsColumnUnlockIcon } from "iconkit/icons/TableCellsColumnUnlockIcon";
import { TableCellsColumnsIcon } from "iconkit/icons/TableCellsColumnsIcon";
import { TableCellsHeaderIcon } from "iconkit/icons/TableCellsHeaderIcon";
import { TableCellsHeaderLockIcon } from "iconkit/icons/TableCellsHeaderLockIcon";
import { TableCellsHeaderUnlockIcon } from "iconkit/icons/TableCellsHeaderUnlockIcon";
import { TableCellsIcon } from "iconkit/icons/TableCellsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TableBarIcon": TableBarIcon,
  "TableCellsColumnLockIcon": TableCellsColumnLockIcon,
  "TableCellsColumnUnlockIcon": TableCellsColumnUnlockIcon,
  "TableCellsColumnsIcon": TableCellsColumnsIcon,
  "TableCellsHeaderIcon": TableCellsHeaderIcon,
  "TableCellsHeaderLockIcon": TableCellsHeaderLockIcon,
  "TableCellsHeaderUnlockIcon": TableCellsHeaderUnlockIcon,
  "TableCellsIcon": TableCellsIcon,
};
