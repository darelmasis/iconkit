import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DesktopSlashIcon } from "iconkit/icons/DesktopSlashIcon";
import { DevIcon } from "iconkit/icons/DevIcon";
import { DeviantartIcon } from "iconkit/icons/DeviantartIcon";
import { DevpostIcon } from "iconkit/icons/DevpostIcon";
import { DewpointIcon } from "iconkit/icons/DewpointIcon";
import { DharmachakraIcon } from "iconkit/icons/DharmachakraIcon";
import { DhlIcon } from "iconkit/icons/DhlIcon";
import { DiagnosesIcon } from "iconkit/icons/DiagnosesIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DesktopSlashIcon": DesktopSlashIcon,
  "DevIcon": DevIcon,
  "DeviantartIcon": DeviantartIcon,
  "DevpostIcon": DevpostIcon,
  "DewpointIcon": DewpointIcon,
  "DharmachakraIcon": DharmachakraIcon,
  "DhlIcon": DhlIcon,
  "DiagnosesIcon": DiagnosesIcon,
};
