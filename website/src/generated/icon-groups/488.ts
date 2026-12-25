import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ToiletPaperSlashIcon } from "iconkit/icons/ToiletPaperSlashIcon";
import { ToiletPaperXmarkIcon } from "iconkit/icons/ToiletPaperXmarkIcon";
import { ToiletPortableIcon } from "iconkit/icons/ToiletPortableIcon";
import { ToiletsPortableIcon } from "iconkit/icons/ToiletsPortableIcon";
import { TomatoIcon } from "iconkit/icons/TomatoIcon";
import { TombstoneAltIcon } from "iconkit/icons/TombstoneAltIcon";
import { TombstoneIcon } from "iconkit/icons/TombstoneIcon";
import { ToolboxIcon } from "iconkit/icons/ToolboxIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ToiletPaperSlashIcon": ToiletPaperSlashIcon,
  "ToiletPaperXmarkIcon": ToiletPaperXmarkIcon,
  "ToiletPortableIcon": ToiletPortableIcon,
  "ToiletsPortableIcon": ToiletsPortableIcon,
  "TomatoIcon": TomatoIcon,
  "TombstoneAltIcon": TombstoneAltIcon,
  "TombstoneIcon": TombstoneIcon,
  "ToolboxIcon": ToolboxIcon,
};
