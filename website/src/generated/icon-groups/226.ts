import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FireFlameIcon } from "iconkit/icons/FireFlameIcon";
import { FireHydrantIcon } from "iconkit/icons/FireHydrantIcon";
import { FireIcon } from "iconkit/icons/FireIcon";
import { FireSmokeIcon } from "iconkit/icons/FireSmokeIcon";
import { FirefoxBrowserIcon } from "iconkit/icons/FirefoxBrowserIcon";
import { FirefoxIcon } from "iconkit/icons/FirefoxIcon";
import { FireplaceIcon } from "iconkit/icons/FireplaceIcon";
import { FirstAidIcon } from "iconkit/icons/FirstAidIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FireFlameIcon": FireFlameIcon,
  "FireHydrantIcon": FireHydrantIcon,
  "FireIcon": FireIcon,
  "FireSmokeIcon": FireSmokeIcon,
  "FirefoxBrowserIcon": FirefoxBrowserIcon,
  "FirefoxIcon": FirefoxIcon,
  "FireplaceIcon": FireplaceIcon,
  "FirstAidIcon": FirstAidIcon,
};
