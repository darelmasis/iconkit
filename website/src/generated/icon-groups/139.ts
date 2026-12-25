import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CloudMoonIcon } from "iconkit/icons/CloudMoonIcon";
import { CloudMoonRainIcon } from "iconkit/icons/CloudMoonRainIcon";
import { CloudMusicIcon } from "iconkit/icons/CloudMusicIcon";
import { CloudPlusIcon } from "iconkit/icons/CloudPlusIcon";
import { CloudQuestionIcon } from "iconkit/icons/CloudQuestionIcon";
import { CloudRainIcon } from "iconkit/icons/CloudRainIcon";
import { CloudRainbowIcon } from "iconkit/icons/CloudRainbowIcon";
import { CloudShowersHeavyIcon } from "iconkit/icons/CloudShowersHeavyIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CloudMoonIcon": CloudMoonIcon,
  "CloudMoonRainIcon": CloudMoonRainIcon,
  "CloudMusicIcon": CloudMusicIcon,
  "CloudPlusIcon": CloudPlusIcon,
  "CloudQuestionIcon": CloudQuestionIcon,
  "CloudRainIcon": CloudRainIcon,
  "CloudRainbowIcon": CloudRainbowIcon,
  "CloudShowersHeavyIcon": CloudShowersHeavyIcon,
};
