import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TableColumnsAddAfterIcon } from "iconkit/icons/TableColumnsAddAfterIcon";
import { TableColumnsAddBeforeIcon } from "iconkit/icons/TableColumnsAddBeforeIcon";
import { TableColumnsMergeNextIcon } from "iconkit/icons/TableColumnsMergeNextIcon";
import { TableColumnsMergePreviousIcon } from "iconkit/icons/TableColumnsMergePreviousIcon";
import { TableColumnsRemoveAfterIcon } from "iconkit/icons/TableColumnsRemoveAfterIcon";
import { TableColumnsRemoveBeforeIcon } from "iconkit/icons/TableColumnsRemoveBeforeIcon";
import { TableDiningIcon } from "iconkit/icons/TableDiningIcon";
import { TableIcon } from "iconkit/icons/TableIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TableColumnsAddAfterIcon": TableColumnsAddAfterIcon,
  "TableColumnsAddBeforeIcon": TableColumnsAddBeforeIcon,
  "TableColumnsMergeNextIcon": TableColumnsMergeNextIcon,
  "TableColumnsMergePreviousIcon": TableColumnsMergePreviousIcon,
  "TableColumnsRemoveAfterIcon": TableColumnsRemoveAfterIcon,
  "TableColumnsRemoveBeforeIcon": TableColumnsRemoveBeforeIcon,
  "TableDiningIcon": TableDiningIcon,
  "TableIcon": TableIcon,
};
