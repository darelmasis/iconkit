import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FolderTimesIcon } from "iconkit/icons/FolderTimesIcon";
import { FolderTreeIcon } from "iconkit/icons/FolderTreeIcon";
import { FolderUserIcon } from "iconkit/icons/FolderUserIcon";
import { FoldersIcon } from "iconkit/icons/FoldersIcon";
import { FonduePotIcon } from "iconkit/icons/FonduePotIcon";
import { FontCaseIcon } from "iconkit/icons/FontCaseIcon";
import { FontIcon } from "iconkit/icons/FontIcon";
import { FonticonsFiIcon } from "iconkit/icons/FonticonsFiIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FolderTimesIcon": FolderTimesIcon,
  "FolderTreeIcon": FolderTreeIcon,
  "FolderUserIcon": FolderUserIcon,
  "FoldersIcon": FoldersIcon,
  "FonduePotIcon": FonduePotIcon,
  "FontCaseIcon": FontCaseIcon,
  "FontIcon": FontIcon,
  "FonticonsFiIcon": FonticonsFiIcon,
};
