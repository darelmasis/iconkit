import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HandsHoldingIcon } from "iconkit/icons/HandsHoldingIcon";
import { HandsIcon } from "iconkit/icons/HandsIcon";
import { HandsPrayingIcon } from "iconkit/icons/HandsPrayingIcon";
import { HandshakeAltSlashIcon } from "iconkit/icons/HandshakeAltSlashIcon";
import { HandshakeIcon } from "iconkit/icons/HandshakeIcon";
import { HanukiahIcon } from "iconkit/icons/HanukiahIcon";
import { HardDriveIcon } from "iconkit/icons/HardDriveIcon";
import { HardHatIcon } from "iconkit/icons/HardHatIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HandsHoldingIcon": HandsHoldingIcon,
  "HandsIcon": HandsIcon,
  "HandsPrayingIcon": HandsPrayingIcon,
  "HandshakeAltSlashIcon": HandshakeAltSlashIcon,
  "HandshakeIcon": HandshakeIcon,
  "HanukiahIcon": HanukiahIcon,
  "HardDriveIcon": HardDriveIcon,
  "HardHatIcon": HardHatIcon,
};
