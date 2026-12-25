import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { YoastIcon } from "iconkit/icons/YoastIcon";
import { YoutubeIcon } from "iconkit/icons/YoutubeIcon";
import { YoutubeShortsIcon } from "iconkit/icons/YoutubeShortsIcon";
import { ZIcon } from "iconkit/icons/ZIcon";
import { ZhihuIcon } from "iconkit/icons/ZhihuIcon";
import { ZoomIcon } from "iconkit/icons/ZoomIcon";
import { ZulipIcon } from "iconkit/icons/ZulipIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "YoastIcon": YoastIcon,
  "YoutubeIcon": YoutubeIcon,
  "YoutubeShortsIcon": YoutubeShortsIcon,
  "ZIcon": ZIcon,
  "ZhihuIcon": ZhihuIcon,
  "ZoomIcon": ZoomIcon,
  "ZulipIcon": ZulipIcon,
};
