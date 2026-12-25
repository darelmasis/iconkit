import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GlobeStandIcon } from "iconkit/icons/GlobeStandIcon";
import { GlobeWifiIcon } from "iconkit/icons/GlobeWifiIcon";
import { GlobeWwwIcon } from "iconkit/icons/GlobeWwwIcon";
import { GoalNetIcon } from "iconkit/icons/GoalNetIcon";
import { GoforeIcon } from "iconkit/icons/GoforeIcon";
import { GolangIcon } from "iconkit/icons/GolangIcon";
import { GolfBallIcon } from "iconkit/icons/GolfBallIcon";
import { GolfClubIcon } from "iconkit/icons/GolfClubIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GlobeStandIcon": GlobeStandIcon,
  "GlobeWifiIcon": GlobeWifiIcon,
  "GlobeWwwIcon": GlobeWwwIcon,
  "GoalNetIcon": GoalNetIcon,
  "GoforeIcon": GoforeIcon,
  "GolangIcon": GolangIcon,
  "GolfBallIcon": GolfBallIcon,
  "GolfClubIcon": GolfClubIcon,
};
