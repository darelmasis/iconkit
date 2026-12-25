import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MusicAltIcon } from "iconkit/icons/MusicAltIcon";
import { MusicAltSlashIcon } from "iconkit/icons/MusicAltSlashIcon";
import { MusicIcon } from "iconkit/icons/MusicIcon";
import { MusicMagnifyingGlassIcon } from "iconkit/icons/MusicMagnifyingGlassIcon";
import { MusicSlashIcon } from "iconkit/icons/MusicSlashIcon";
import { MustacheIcon } from "iconkit/icons/MustacheIcon";
import { NIcon } from "iconkit/icons/NIcon";
import { NairaSignIcon } from "iconkit/icons/NairaSignIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MusicAltIcon": MusicAltIcon,
  "MusicAltSlashIcon": MusicAltSlashIcon,
  "MusicIcon": MusicIcon,
  "MusicMagnifyingGlassIcon": MusicMagnifyingGlassIcon,
  "MusicSlashIcon": MusicSlashIcon,
  "MustacheIcon": MustacheIcon,
  "NIcon": NIcon,
  "NairaSignIcon": NairaSignIcon,
};
