import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MittenIcon } from "iconkit/icons/MittenIcon";
import { MixIcon } from "iconkit/icons/MixIcon";
import { MixcloudIcon } from "iconkit/icons/MixcloudIcon";
import { MixerIcon } from "iconkit/icons/MixerIcon";
import { MizuniIcon } from "iconkit/icons/MizuniIcon";
import { MobileAltIcon } from "iconkit/icons/MobileAltIcon";
import { MobileAndroidAltIcon } from "iconkit/icons/MobileAndroidAltIcon";
import { MobileArrowDownIcon } from "iconkit/icons/MobileArrowDownIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MittenIcon": MittenIcon,
  "MixIcon": MixIcon,
  "MixcloudIcon": MixcloudIcon,
  "MixerIcon": MixerIcon,
  "MizuniIcon": MizuniIcon,
  "MobileAltIcon": MobileAltIcon,
  "MobileAndroidAltIcon": MobileAndroidAltIcon,
  "MobileArrowDownIcon": MobileArrowDownIcon,
};
