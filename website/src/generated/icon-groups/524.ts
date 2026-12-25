import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { VialVirusIcon } from "iconkit/icons/VialVirusIcon";
import { VialsIcon } from "iconkit/icons/VialsIcon";
import { ViberIcon } from "iconkit/icons/ViberIcon";
import { VideoArrowDownLeftIcon } from "iconkit/icons/VideoArrowDownLeftIcon";
import { VideoArrowUpRightIcon } from "iconkit/icons/VideoArrowUpRightIcon";
import { VideoDownToLineIcon } from "iconkit/icons/VideoDownToLineIcon";
import { VideoIcon } from "iconkit/icons/VideoIcon";
import { VideoPlusIcon } from "iconkit/icons/VideoPlusIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "VialVirusIcon": VialVirusIcon,
  "VialsIcon": VialsIcon,
  "ViberIcon": ViberIcon,
  "VideoArrowDownLeftIcon": VideoArrowDownLeftIcon,
  "VideoArrowUpRightIcon": VideoArrowUpRightIcon,
  "VideoDownToLineIcon": VideoDownToLineIcon,
  "VideoIcon": VideoIcon,
  "VideoPlusIcon": VideoPlusIcon,
};
