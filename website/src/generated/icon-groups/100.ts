import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ChalkboardTeacherIcon } from "iconkit/icons/ChalkboardTeacherIcon";
import { ChampagneGlassIcon } from "iconkit/icons/ChampagneGlassIcon";
import { ChampagneGlassesIcon } from "iconkit/icons/ChampagneGlassesIcon";
import { ChargingStationIcon } from "iconkit/icons/ChargingStationIcon";
import { ChartBulletIcon } from "iconkit/icons/ChartBulletIcon";
import { ChartCandlestickIcon } from "iconkit/icons/ChartCandlestickIcon";
import { ChartColumnIcon } from "iconkit/icons/ChartColumnIcon";
import { ChartDiagramIcon } from "iconkit/icons/ChartDiagramIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ChalkboardTeacherIcon": ChalkboardTeacherIcon,
  "ChampagneGlassIcon": ChampagneGlassIcon,
  "ChampagneGlassesIcon": ChampagneGlassesIcon,
  "ChargingStationIcon": ChargingStationIcon,
  "ChartBulletIcon": ChartBulletIcon,
  "ChartCandlestickIcon": ChartCandlestickIcon,
  "ChartColumnIcon": ChartColumnIcon,
  "ChartDiagramIcon": ChartDiagramIcon,
};
