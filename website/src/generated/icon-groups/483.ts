import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ThetaIcon } from "iconkit/icons/ThetaIcon";
import { ThinkPeaksIcon } from "iconkit/icons/ThinkPeaksIcon";
import { ThoughtBubbleIcon } from "iconkit/icons/ThoughtBubbleIcon";
import { ThreadsIcon } from "iconkit/icons/ThreadsIcon";
import { ThreemaIcon } from "iconkit/icons/ThreemaIcon";
import { ThumbTackIcon } from "iconkit/icons/ThumbTackIcon";
import { ThumbTackSlashIcon } from "iconkit/icons/ThumbTackSlashIcon";
import { ThumbsDownIcon } from "iconkit/icons/ThumbsDownIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ThetaIcon": ThetaIcon,
  "ThinkPeaksIcon": ThinkPeaksIcon,
  "ThoughtBubbleIcon": ThoughtBubbleIcon,
  "ThreadsIcon": ThreadsIcon,
  "ThreemaIcon": ThreemaIcon,
  "ThumbTackIcon": ThumbTackIcon,
  "ThumbTackSlashIcon": ThumbTackSlashIcon,
  "ThumbsDownIcon": ThumbsDownIcon,
};
