import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FileCircleXmarkIcon } from "iconkit/icons/FileCircleXmarkIcon";
import { FileClipboardIcon } from "iconkit/icons/FileClipboardIcon";
import { FileCodeIcon } from "iconkit/icons/FileCodeIcon";
import { FileContractIcon } from "iconkit/icons/FileContractIcon";
import { FileCssIcon } from "iconkit/icons/FileCssIcon";
import { FileCsvIcon } from "iconkit/icons/FileCsvIcon";
import { FileDashedLineIcon } from "iconkit/icons/FileDashedLineIcon";
import { FileDocIcon } from "iconkit/icons/FileDocIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FileCircleXmarkIcon": FileCircleXmarkIcon,
  "FileClipboardIcon": FileClipboardIcon,
  "FileCodeIcon": FileCodeIcon,
  "FileContractIcon": FileContractIcon,
  "FileCssIcon": FileCssIcon,
  "FileCsvIcon": FileCsvIcon,
  "FileDashedLineIcon": FileDashedLineIcon,
  "FileDocIcon": FileDocIcon,
};
