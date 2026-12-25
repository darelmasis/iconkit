import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FilePowerpointIcon } from "iconkit/icons/FilePowerpointIcon";
import { FilePptIcon } from "iconkit/icons/FilePptIcon";
import { FilePrescriptionIcon } from "iconkit/icons/FilePrescriptionIcon";
import { FileShieldIcon } from "iconkit/icons/FileShieldIcon";
import { FileSignatureIcon } from "iconkit/icons/FileSignatureIcon";
import { FileSlashIcon } from "iconkit/icons/FileSlashIcon";
import { FileSpreadsheetIcon } from "iconkit/icons/FileSpreadsheetIcon";
import { FileSvgIcon } from "iconkit/icons/FileSvgIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FilePowerpointIcon": FilePowerpointIcon,
  "FilePptIcon": FilePptIcon,
  "FilePrescriptionIcon": FilePrescriptionIcon,
  "FileShieldIcon": FileShieldIcon,
  "FileSignatureIcon": FileSignatureIcon,
  "FileSlashIcon": FileSlashIcon,
  "FileSpreadsheetIcon": FileSpreadsheetIcon,
  "FileSvgIcon": FileSvgIcon,
};
