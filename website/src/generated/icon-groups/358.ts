import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PaperclipVerticalIcon } from "iconkit/icons/PaperclipVerticalIcon";
import { ParachuteBoxIcon } from "iconkit/icons/ParachuteBoxIcon";
import { ParagraphIcon } from "iconkit/icons/ParagraphIcon";
import { ParagraphLeftIcon } from "iconkit/icons/ParagraphLeftIcon";
import { ParkingIcon } from "iconkit/icons/ParkingIcon";
import { ParkingSlashIcon } from "iconkit/icons/ParkingSlashIcon";
import { PartyBellIcon } from "iconkit/icons/PartyBellIcon";
import { PartyHornIcon } from "iconkit/icons/PartyHornIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PaperclipVerticalIcon": PaperclipVerticalIcon,
  "ParachuteBoxIcon": ParachuteBoxIcon,
  "ParagraphIcon": ParagraphIcon,
  "ParagraphLeftIcon": ParagraphLeftIcon,
  "ParkingIcon": ParkingIcon,
  "ParkingSlashIcon": ParkingSlashIcon,
  "PartyBellIcon": PartyBellIcon,
  "PartyHornIcon": PartyHornIcon,
};
