import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ToothIcon } from "iconkit/icons/ToothIcon";
import { ToothbrushIcon } from "iconkit/icons/ToothbrushIcon";
import { TorBrowserIcon } from "iconkit/icons/TorBrowserIcon";
import { ToriiGateIcon } from "iconkit/icons/ToriiGateIcon";
import { TornadoIcon } from "iconkit/icons/TornadoIcon";
import { TowerCellIcon } from "iconkit/icons/TowerCellIcon";
import { TowerControlIcon } from "iconkit/icons/TowerControlIcon";
import { TowerObservationIcon } from "iconkit/icons/TowerObservationIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ToothIcon": ToothIcon,
  "ToothbrushIcon": ToothbrushIcon,
  "TorBrowserIcon": TorBrowserIcon,
  "ToriiGateIcon": ToriiGateIcon,
  "TornadoIcon": TornadoIcon,
  "TowerCellIcon": TowerCellIcon,
  "TowerControlIcon": TowerControlIcon,
  "TowerObservationIcon": TowerObservationIcon,
};
