import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DaggerIcon } from "iconkit/icons/DaggerIcon";
import { DailymotionIcon } from "iconkit/icons/DailymotionIcon";
import { DanishKroneSignIcon } from "iconkit/icons/DanishKroneSignIcon";
import { DartLangIcon } from "iconkit/icons/DartLangIcon";
import { DashIcon } from "iconkit/icons/DashIcon";
import { DashboardIcon } from "iconkit/icons/DashboardIcon";
import { DashcubeIcon } from "iconkit/icons/DashcubeIcon";
import { DatabaseIcon } from "iconkit/icons/DatabaseIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DaggerIcon": DaggerIcon,
  "DailymotionIcon": DailymotionIcon,
  "DanishKroneSignIcon": DanishKroneSignIcon,
  "DartLangIcon": DartLangIcon,
  "DashIcon": DashIcon,
  "DashboardIcon": DashboardIcon,
  "DashcubeIcon": DashcubeIcon,
  "DatabaseIcon": DatabaseIcon,
};
