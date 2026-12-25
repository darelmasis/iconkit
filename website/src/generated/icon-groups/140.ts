import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CloudShowersIcon } from "iconkit/icons/CloudShowersIcon";
import { CloudShowersWaterIcon } from "iconkit/icons/CloudShowersWaterIcon";
import { CloudSlashIcon } from "iconkit/icons/CloudSlashIcon";
import { CloudSleetIcon } from "iconkit/icons/CloudSleetIcon";
import { CloudSnowIcon } from "iconkit/icons/CloudSnowIcon";
import { CloudSunIcon } from "iconkit/icons/CloudSunIcon";
import { CloudSunRainIcon } from "iconkit/icons/CloudSunRainIcon";
import { CloudWordIcon } from "iconkit/icons/CloudWordIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CloudShowersIcon": CloudShowersIcon,
  "CloudShowersWaterIcon": CloudShowersWaterIcon,
  "CloudSlashIcon": CloudSlashIcon,
  "CloudSleetIcon": CloudSleetIcon,
  "CloudSnowIcon": CloudSnowIcon,
  "CloudSunIcon": CloudSunIcon,
  "CloudSunRainIcon": CloudSunRainIcon,
  "CloudWordIcon": CloudWordIcon,
};
