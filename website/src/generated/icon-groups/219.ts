import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FileLockIcon } from "iconkit/icons/FileLockIcon";
import { FileMagnifyingGlassIcon } from "iconkit/icons/FileMagnifyingGlassIcon";
import { FileMdIcon } from "iconkit/icons/FileMdIcon";
import { FileMedicalAltIcon } from "iconkit/icons/FileMedicalAltIcon";
import { FileMedicalIcon } from "iconkit/icons/FileMedicalIcon";
import { FileMidiIcon } from "iconkit/icons/FileMidiIcon";
import { FileMinusIcon } from "iconkit/icons/FileMinusIcon";
import { FileMovIcon } from "iconkit/icons/FileMovIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FileLockIcon": FileLockIcon,
  "FileMagnifyingGlassIcon": FileMagnifyingGlassIcon,
  "FileMdIcon": FileMdIcon,
  "FileMedicalAltIcon": FileMedicalAltIcon,
  "FileMedicalIcon": FileMedicalIcon,
  "FileMidiIcon": FileMidiIcon,
  "FileMinusIcon": FileMinusIcon,
  "FileMovIcon": FileMovIcon,
};
