import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HockeyMaskIcon } from "iconkit/icons/HockeyMaskIcon";
import { HockeyPuckIcon } from "iconkit/icons/HockeyPuckIcon";
import { HockeyStickIcon } from "iconkit/icons/HockeyStickIcon";
import { HockeyStickPuckIcon } from "iconkit/icons/HockeyStickPuckIcon";
import { HockeySticksIcon } from "iconkit/icons/HockeySticksIcon";
import { HollyBerryIcon } from "iconkit/icons/HollyBerryIcon";
import { HomeBlankIcon } from "iconkit/icons/HomeBlankIcon";
import { HomeHeartIcon } from "iconkit/icons/HomeHeartIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HockeyMaskIcon": HockeyMaskIcon,
  "HockeyPuckIcon": HockeyPuckIcon,
  "HockeyStickIcon": HockeyStickIcon,
  "HockeyStickPuckIcon": HockeyStickPuckIcon,
  "HockeySticksIcon": HockeySticksIcon,
  "HollyBerryIcon": HollyBerryIcon,
  "HomeBlankIcon": HomeBlankIcon,
  "HomeHeartIcon": HomeHeartIcon,
};
