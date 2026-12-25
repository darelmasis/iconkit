import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ToggleLargeOnIcon } from "iconkit/icons/ToggleLargeOnIcon";
import { ToggleOffIcon } from "iconkit/icons/ToggleOffIcon";
import { ToggleOnIcon } from "iconkit/icons/ToggleOnIcon";
import { ToiletIcon } from "iconkit/icons/ToiletIcon";
import { ToiletPaperBlankUnderIcon } from "iconkit/icons/ToiletPaperBlankUnderIcon";
import { ToiletPaperCheckIcon } from "iconkit/icons/ToiletPaperCheckIcon";
import { ToiletPaperIcon } from "iconkit/icons/ToiletPaperIcon";
import { ToiletPaperReverseSlashIcon } from "iconkit/icons/ToiletPaperReverseSlashIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ToggleLargeOnIcon": ToggleLargeOnIcon,
  "ToggleOffIcon": ToggleOffIcon,
  "ToggleOnIcon": ToggleOnIcon,
  "ToiletIcon": ToiletIcon,
  "ToiletPaperBlankUnderIcon": ToiletPaperBlankUnderIcon,
  "ToiletPaperCheckIcon": ToiletPaperCheckIcon,
  "ToiletPaperIcon": ToiletPaperIcon,
  "ToiletPaperReverseSlashIcon": ToiletPaperReverseSlashIcon,
};
