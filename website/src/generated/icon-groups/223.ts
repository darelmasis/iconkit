import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FileXlsIcon } from "iconkit/icons/FileXlsIcon";
import { FileXmlIcon } from "iconkit/icons/FileXmlIcon";
import { FileZipIcon } from "iconkit/icons/FileZipIcon";
import { FilesIcon } from "iconkit/icons/FilesIcon";
import { FilesMedicalIcon } from "iconkit/icons/FilesMedicalIcon";
import { FilesPinwheelIcon } from "iconkit/icons/FilesPinwheelIcon";
import { FillDripIcon } from "iconkit/icons/FillDripIcon";
import { FillIcon } from "iconkit/icons/FillIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FileXlsIcon": FileXlsIcon,
  "FileXmlIcon": FileXmlIcon,
  "FileZipIcon": FileZipIcon,
  "FilesIcon": FilesIcon,
  "FilesMedicalIcon": FilesMedicalIcon,
  "FilesPinwheelIcon": FilesPinwheelIcon,
  "FillDripIcon": FillDripIcon,
  "FillIcon": FillIcon,
};
