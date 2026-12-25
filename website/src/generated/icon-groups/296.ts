import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { KIcon } from "iconkit/icons/KIcon";
import { KaabaIcon } from "iconkit/icons/KaabaIcon";
import { KaggleIcon } from "iconkit/icons/KaggleIcon";
import { KakaoTalkIcon } from "iconkit/icons/KakaoTalkIcon";
import { KayakIcon } from "iconkit/icons/KayakIcon";
import { KazooIcon } from "iconkit/icons/KazooIcon";
import { KerningIcon } from "iconkit/icons/KerningIcon";
import { KettlebellIcon } from "iconkit/icons/KettlebellIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "KIcon": KIcon,
  "KaabaIcon": KaabaIcon,
  "KaggleIcon": KaggleIcon,
  "KakaoTalkIcon": KakaoTalkIcon,
  "KayakIcon": KayakIcon,
  "KazooIcon": KazooIcon,
  "KerningIcon": KerningIcon,
  "KettlebellIcon": KettlebellIcon,
};
