import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TableRowsRemoveAboveIcon } from "iconkit/icons/TableRowsRemoveAboveIcon";
import { TableRowsRemoveBelowIcon } from "iconkit/icons/TableRowsRemoveBelowIcon";
import { TableSlashIcon } from "iconkit/icons/TableSlashIcon";
import { TableTennisPaddleIcon } from "iconkit/icons/TableTennisPaddleIcon";
import { TableTreeIcon } from "iconkit/icons/TableTreeIcon";
import { TabletAltIcon } from "iconkit/icons/TabletAltIcon";
import { TabletAndroidAltIcon } from "iconkit/icons/TabletAndroidAltIcon";
import { TabletButtonIcon } from "iconkit/icons/TabletButtonIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TableRowsRemoveAboveIcon": TableRowsRemoveAboveIcon,
  "TableRowsRemoveBelowIcon": TableRowsRemoveBelowIcon,
  "TableSlashIcon": TableSlashIcon,
  "TableTennisPaddleIcon": TableTennisPaddleIcon,
  "TableTreeIcon": TableTreeIcon,
  "TabletAltIcon": TabletAltIcon,
  "TabletAndroidAltIcon": TabletAndroidAltIcon,
  "TabletButtonIcon": TabletButtonIcon,
};
