import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { VideoQuestionIcon } from "iconkit/icons/VideoQuestionIcon";
import { VideoSlashIcon } from "iconkit/icons/VideoSlashIcon";
import { ViharaIcon } from "iconkit/icons/ViharaIcon";
import { VimIcon } from "iconkit/icons/VimIcon";
import { VimeoIcon } from "iconkit/icons/VimeoIcon";
import { VimeoVIcon } from "iconkit/icons/VimeoVIcon";
import { VineIcon } from "iconkit/icons/VineIcon";
import { ViolinIcon } from "iconkit/icons/ViolinIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "VideoQuestionIcon": VideoQuestionIcon,
  "VideoSlashIcon": VideoSlashIcon,
  "ViharaIcon": ViharaIcon,
  "VimIcon": VimIcon,
  "VimeoIcon": VimeoIcon,
  "VimeoVIcon": VimeoVIcon,
  "VineIcon": VineIcon,
  "ViolinIcon": ViolinIcon,
};
