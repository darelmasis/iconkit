import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ComputerSpeakerIcon } from "iconkit/icons/ComputerSpeakerIcon";
import { ConfluenceIcon } from "iconkit/icons/ConfluenceIcon";
import { ConnectdevelopIcon } from "iconkit/icons/ConnectdevelopIcon";
import { ConstructionIcon } from "iconkit/icons/ConstructionIcon";
import { ContainerStorageIcon } from "iconkit/icons/ContainerStorageIcon";
import { ContaoIcon } from "iconkit/icons/ContaoIcon";
import { ConveyorBeltAltIcon } from "iconkit/icons/ConveyorBeltAltIcon";
import { ConveyorBeltArmIcon } from "iconkit/icons/ConveyorBeltArmIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ComputerSpeakerIcon": ComputerSpeakerIcon,
  "ConfluenceIcon": ConfluenceIcon,
  "ConnectdevelopIcon": ConnectdevelopIcon,
  "ConstructionIcon": ConstructionIcon,
  "ContainerStorageIcon": ContainerStorageIcon,
  "ContaoIcon": ContaoIcon,
  "ConveyorBeltAltIcon": ConveyorBeltAltIcon,
  "ConveyorBeltArmIcon": ConveyorBeltArmIcon,
};
