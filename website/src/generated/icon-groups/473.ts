import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TableLayoutIcon } from "iconkit/icons/TableLayoutIcon";
import { TableListIcon } from "iconkit/icons/TableListIcon";
import { TablePicnicIcon } from "iconkit/icons/TablePicnicIcon";
import { TablePivotIcon } from "iconkit/icons/TablePivotIcon";
import { TableRowsAddAboveIcon } from "iconkit/icons/TableRowsAddAboveIcon";
import { TableRowsAddBelowIcon } from "iconkit/icons/TableRowsAddBelowIcon";
import { TableRowsMergeNextIcon } from "iconkit/icons/TableRowsMergeNextIcon";
import { TableRowsMergePreviousIcon } from "iconkit/icons/TableRowsMergePreviousIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TableLayoutIcon": TableLayoutIcon,
  "TableListIcon": TableListIcon,
  "TablePicnicIcon": TablePicnicIcon,
  "TablePivotIcon": TablePivotIcon,
  "TableRowsAddAboveIcon": TableRowsAddAboveIcon,
  "TableRowsAddBelowIcon": TableRowsAddBelowIcon,
  "TableRowsMergeNextIcon": TableRowsMergeNextIcon,
  "TableRowsMergePreviousIcon": TableRowsMergePreviousIcon,
};
