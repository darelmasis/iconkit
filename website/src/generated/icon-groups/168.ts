import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DemocratIcon } from "iconkit/icons/DemocratIcon";
import { DeploydogIcon } from "iconkit/icons/DeploydogIcon";
import { DeskIcon } from "iconkit/icons/DeskIcon";
import { DeskproIcon } from "iconkit/icons/DeskproIcon";
import { DesktopArrowDownIcon } from "iconkit/icons/DesktopArrowDownIcon";
import { DesktopCodeIcon } from "iconkit/icons/DesktopCodeIcon";
import { DesktopIcon } from "iconkit/icons/DesktopIcon";
import { DesktopMedicalIcon } from "iconkit/icons/DesktopMedicalIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DemocratIcon": DemocratIcon,
  "DeploydogIcon": DeploydogIcon,
  "DeskIcon": DeskIcon,
  "DeskproIcon": DeskproIcon,
  "DesktopArrowDownIcon": DesktopArrowDownIcon,
  "DesktopCodeIcon": DesktopCodeIcon,
  "DesktopIcon": DesktopIcon,
  "DesktopMedicalIcon": DesktopMedicalIcon,
};
