import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { Transporter6Icon } from "iconkit/icons/Transporter6Icon";
import { Transporter7Icon } from "iconkit/icons/Transporter7Icon";
import { TransporterEmptyIcon } from "iconkit/icons/TransporterEmptyIcon";
import { TransporterIcon } from "iconkit/icons/TransporterIcon";
import { TrashAltIcon } from "iconkit/icons/TrashAltIcon";
import { TrashAltSlashIcon } from "iconkit/icons/TrashAltSlashIcon";
import { TrashArrowTurnLeftIcon } from "iconkit/icons/TrashArrowTurnLeftIcon";
import { TrashArrowUpIcon } from "iconkit/icons/TrashArrowUpIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "Transporter6Icon": Transporter6Icon,
  "Transporter7Icon": Transporter7Icon,
  "TransporterEmptyIcon": TransporterEmptyIcon,
  "TransporterIcon": TransporterIcon,
  "TrashAltIcon": TrashAltIcon,
  "TrashAltSlashIcon": TrashAltSlashIcon,
  "TrashArrowTurnLeftIcon": TrashArrowTurnLeftIcon,
  "TrashArrowUpIcon": TrashArrowUpIcon,
};
