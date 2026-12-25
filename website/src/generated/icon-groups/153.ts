import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CommentSmsIcon } from "iconkit/icons/CommentSmsIcon";
import { CommentTextIcon } from "iconkit/icons/CommentTextIcon";
import { CommentTimesIcon } from "iconkit/icons/CommentTimesIcon";
import { CommentWaveformIcon } from "iconkit/icons/CommentWaveformIcon";
import { CommentsAltDollarIcon } from "iconkit/icons/CommentsAltDollarIcon";
import { CommentsAltIcon } from "iconkit/icons/CommentsAltIcon";
import { CommentsDollarIcon } from "iconkit/icons/CommentsDollarIcon";
import { CommentsIcon } from "iconkit/icons/CommentsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CommentSmsIcon": CommentSmsIcon,
  "CommentTextIcon": CommentTextIcon,
  "CommentTimesIcon": CommentTimesIcon,
  "CommentWaveformIcon": CommentWaveformIcon,
  "CommentsAltDollarIcon": CommentsAltDollarIcon,
  "CommentsAltIcon": CommentsAltIcon,
  "CommentsDollarIcon": CommentsDollarIcon,
  "CommentsIcon": CommentsIcon,
};
