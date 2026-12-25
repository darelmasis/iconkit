import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FileEditIcon } from "iconkit/icons/FileEditIcon";
import { FileEpsIcon } from "iconkit/icons/FileEpsIcon";
import { FileExcelIcon } from "iconkit/icons/FileExcelIcon";
import { FileExclamationIcon } from "iconkit/icons/FileExclamationIcon";
import { FileFragmentIcon } from "iconkit/icons/FileFragmentIcon";
import { FileGifIcon } from "iconkit/icons/FileGifIcon";
import { FileHalfDashedIcon } from "iconkit/icons/FileHalfDashedIcon";
import { FileHeartIcon } from "iconkit/icons/FileHeartIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FileEditIcon": FileEditIcon,
  "FileEpsIcon": FileEpsIcon,
  "FileExcelIcon": FileExcelIcon,
  "FileExclamationIcon": FileExclamationIcon,
  "FileFragmentIcon": FileFragmentIcon,
  "FileGifIcon": FileGifIcon,
  "FileHalfDashedIcon": FileHalfDashedIcon,
  "FileHeartIcon": FileHeartIcon,
};
