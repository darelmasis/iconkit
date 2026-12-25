import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { RaindropsIcon } from "iconkit/icons/RaindropsIcon";
import { RamIcon } from "iconkit/icons/RamIcon";
import { RampLoadingIcon } from "iconkit/icons/RampLoadingIcon";
import { RandomIcon } from "iconkit/icons/RandomIcon";
import { RankingStarIcon } from "iconkit/icons/RankingStarIcon";
import { RaspberryPiIcon } from "iconkit/icons/RaspberryPiIcon";
import { RavelryIcon } from "iconkit/icons/RavelryIcon";
import { RaygunIcon } from "iconkit/icons/RaygunIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "RaindropsIcon": RaindropsIcon,
  "RamIcon": RamIcon,
  "RampLoadingIcon": RampLoadingIcon,
  "RandomIcon": RandomIcon,
  "RankingStarIcon": RankingStarIcon,
  "RaspberryPiIcon": RaspberryPiIcon,
  "RavelryIcon": RavelryIcon,
  "RaygunIcon": RaygunIcon,
};
