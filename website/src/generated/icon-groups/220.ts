import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FileMp3Icon } from "iconkit/icons/FileMp3Icon";
import { FileMp4Icon } from "iconkit/icons/FileMp4Icon";
import { FileMusicIcon } from "iconkit/icons/FileMusicIcon";
import { FileOdfIcon } from "iconkit/icons/FileOdfIcon";
import { FilePdfIcon } from "iconkit/icons/FilePdfIcon";
import { FilePlusIcon } from "iconkit/icons/FilePlusIcon";
import { FilePlusMinusIcon } from "iconkit/icons/FilePlusMinusIcon";
import { FilePngIcon } from "iconkit/icons/FilePngIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FileMp3Icon": FileMp3Icon,
  "FileMp4Icon": FileMp4Icon,
  "FileMusicIcon": FileMusicIcon,
  "FileOdfIcon": FileOdfIcon,
  "FilePdfIcon": FilePdfIcon,
  "FilePlusIcon": FilePlusIcon,
  "FilePlusMinusIcon": FilePlusMinusIcon,
  "FilePngIcon": FilePngIcon,
};
