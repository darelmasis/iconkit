import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FolderArrowRightIcon } from "iconkit/icons/FolderArrowRightIcon";
import { FolderArrowUpIcon } from "iconkit/icons/FolderArrowUpIcon";
import { FolderBookmarkIcon } from "iconkit/icons/FolderBookmarkIcon";
import { FolderCheckIcon } from "iconkit/icons/FolderCheckIcon";
import { FolderClosedIcon } from "iconkit/icons/FolderClosedIcon";
import { FolderCogIcon } from "iconkit/icons/FolderCogIcon";
import { FolderGridIcon } from "iconkit/icons/FolderGridIcon";
import { FolderHeartIcon } from "iconkit/icons/FolderHeartIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FolderArrowRightIcon": FolderArrowRightIcon,
  "FolderArrowUpIcon": FolderArrowUpIcon,
  "FolderBookmarkIcon": FolderBookmarkIcon,
  "FolderCheckIcon": FolderCheckIcon,
  "FolderClosedIcon": FolderClosedIcon,
  "FolderCogIcon": FolderCogIcon,
  "FolderGridIcon": FolderGridIcon,
  "FolderHeartIcon": FolderHeartIcon,
};
