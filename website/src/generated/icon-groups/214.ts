import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FileAwardIcon } from "iconkit/icons/FileAwardIcon";
import { FileBanIcon } from "iconkit/icons/FileBanIcon";
import { FileBinaryIcon } from "iconkit/icons/FileBinaryIcon";
import { FileBracketsCurlyIcon } from "iconkit/icons/FileBracketsCurlyIcon";
import { FileCadIcon } from "iconkit/icons/FileCadIcon";
import { FileCaretDownIcon } from "iconkit/icons/FileCaretDownIcon";
import { FileCaretUpIcon } from "iconkit/icons/FileCaretUpIcon";
import { FileChartColumnIcon } from "iconkit/icons/FileChartColumnIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FileAwardIcon": FileAwardIcon,
  "FileBanIcon": FileBanIcon,
  "FileBinaryIcon": FileBinaryIcon,
  "FileBracketsCurlyIcon": FileBracketsCurlyIcon,
  "FileCadIcon": FileCadIcon,
  "FileCaretDownIcon": FileCaretDownIcon,
  "FileCaretUpIcon": FileCaretUpIcon,
  "FileChartColumnIcon": FileChartColumnIcon,
};
