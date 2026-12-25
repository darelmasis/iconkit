import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FlowerTulipIcon } from "iconkit/icons/FlowerTulipIcon";
import { FluteIcon } from "iconkit/icons/FluteIcon";
import { FlutterIcon } from "iconkit/icons/FlutterIcon";
import { FluxCapacitorIcon } from "iconkit/icons/FluxCapacitorIcon";
import { FlyIcon } from "iconkit/icons/FlyIcon";
import { FlyingDiscIcon } from "iconkit/icons/FlyingDiscIcon";
import { FolderArrowDownIcon } from "iconkit/icons/FolderArrowDownIcon";
import { FolderArrowLeftIcon } from "iconkit/icons/FolderArrowLeftIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FlowerTulipIcon": FlowerTulipIcon,
  "FluteIcon": FluteIcon,
  "FlutterIcon": FlutterIcon,
  "FluxCapacitorIcon": FluxCapacitorIcon,
  "FlyIcon": FlyIcon,
  "FlyingDiscIcon": FlyingDiscIcon,
  "FolderArrowDownIcon": FolderArrowDownIcon,
  "FolderArrowLeftIcon": FolderArrowLeftIcon,
};
