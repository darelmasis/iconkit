import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FolderIcon } from "iconkit/icons/FolderIcon";
import { FolderImageIcon } from "iconkit/icons/FolderImageIcon";
import { FolderMagnifyingGlassIcon } from "iconkit/icons/FolderMagnifyingGlassIcon";
import { FolderMedicalIcon } from "iconkit/icons/FolderMedicalIcon";
import { FolderMinusIcon } from "iconkit/icons/FolderMinusIcon";
import { FolderMusicIcon } from "iconkit/icons/FolderMusicIcon";
import { FolderOpenIcon } from "iconkit/icons/FolderOpenIcon";
import { FolderPlusIcon } from "iconkit/icons/FolderPlusIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FolderIcon": FolderIcon,
  "FolderImageIcon": FolderImageIcon,
  "FolderMagnifyingGlassIcon": FolderMagnifyingGlassIcon,
  "FolderMedicalIcon": FolderMedicalIcon,
  "FolderMinusIcon": FolderMinusIcon,
  "FolderMusicIcon": FolderMusicIcon,
  "FolderOpenIcon": FolderOpenIcon,
  "FolderPlusIcon": FolderPlusIcon,
};
