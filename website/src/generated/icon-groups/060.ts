import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BookmarkIcon } from "iconkit/icons/BookmarkIcon";
import { BookmarkPlusIcon } from "iconkit/icons/BookmarkPlusIcon";
import { BookmarkSlashIcon } from "iconkit/icons/BookmarkSlashIcon";
import { BooksIcon } from "iconkit/icons/BooksIcon";
import { BooksMedicalIcon } from "iconkit/icons/BooksMedicalIcon";
import { BoomboxIcon } from "iconkit/icons/BoomboxIcon";
import { BootHeeledIcon } from "iconkit/icons/BootHeeledIcon";
import { BootIcon } from "iconkit/icons/BootIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BookmarkIcon": BookmarkIcon,
  "BookmarkPlusIcon": BookmarkPlusIcon,
  "BookmarkSlashIcon": BookmarkSlashIcon,
  "BooksIcon": BooksIcon,
  "BooksMedicalIcon": BooksMedicalIcon,
  "BoomboxIcon": BoomboxIcon,
  "BootHeeledIcon": BootHeeledIcon,
  "BootIcon": BootIcon,
};
