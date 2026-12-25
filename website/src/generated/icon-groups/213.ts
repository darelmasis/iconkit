import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FighterJetIcon } from "iconkit/icons/FighterJetIcon";
import { FigmaIcon } from "iconkit/icons/FigmaIcon";
import { FileAiffIcon } from "iconkit/icons/FileAiffIcon";
import { FileAltIcon } from "iconkit/icons/FileAltIcon";
import { FileArchiveIcon } from "iconkit/icons/FileArchiveIcon";
import { FileArrowDownIcon } from "iconkit/icons/FileArrowDownIcon";
import { FileArrowUpIcon } from "iconkit/icons/FileArrowUpIcon";
import { FileAudioIcon } from "iconkit/icons/FileAudioIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FighterJetIcon": FighterJetIcon,
  "FigmaIcon": FigmaIcon,
  "FileAiffIcon": FileAiffIcon,
  "FileAltIcon": FileAltIcon,
  "FileArchiveIcon": FileArchiveIcon,
  "FileArrowDownIcon": FileArrowDownIcon,
  "FileArrowUpIcon": FileArrowUpIcon,
  "FileAudioIcon": FileAudioIcon,
};
