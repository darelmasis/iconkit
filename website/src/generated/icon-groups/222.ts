import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FileTexIcon } from "iconkit/icons/FileTexIcon";
import { FileTimesIcon } from "iconkit/icons/FileTimesIcon";
import { FileTxtIcon } from "iconkit/icons/FileTxtIcon";
import { FileUserIcon } from "iconkit/icons/FileUserIcon";
import { FileVectorIcon } from "iconkit/icons/FileVectorIcon";
import { FileVideoIcon } from "iconkit/icons/FileVideoIcon";
import { FileWavIcon } from "iconkit/icons/FileWavIcon";
import { FileWordIcon } from "iconkit/icons/FileWordIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FileTexIcon": FileTexIcon,
  "FileTimesIcon": FileTimesIcon,
  "FileTxtIcon": FileTxtIcon,
  "FileUserIcon": FileUserIcon,
  "FileVectorIcon": FileVectorIcon,
  "FileVideoIcon": FileVideoIcon,
  "FileWavIcon": FileWavIcon,
  "FileWordIcon": FileWordIcon,
};
