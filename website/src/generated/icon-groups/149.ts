import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CommentAltSlashIcon } from "iconkit/icons/CommentAltSlashIcon";
import { CommentAltSmileIcon } from "iconkit/icons/CommentAltSmileIcon";
import { CommentAltTextIcon } from "iconkit/icons/CommentAltTextIcon";
import { CommentAltTimesIcon } from "iconkit/icons/CommentAltTimesIcon";
import { CommentArrowDownIcon } from "iconkit/icons/CommentArrowDownIcon";
import { CommentArrowUpIcon } from "iconkit/icons/CommentArrowUpIcon";
import { CommentArrowUpRightIcon } from "iconkit/icons/CommentArrowUpRightIcon";
import { CommentCaptionsIcon } from "iconkit/icons/CommentCaptionsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CommentAltSlashIcon": CommentAltSlashIcon,
  "CommentAltSmileIcon": CommentAltSmileIcon,
  "CommentAltTextIcon": CommentAltTextIcon,
  "CommentAltTimesIcon": CommentAltTimesIcon,
  "CommentArrowDownIcon": CommentArrowDownIcon,
  "CommentArrowUpIcon": CommentArrowUpIcon,
  "CommentArrowUpRightIcon": CommentArrowUpRightIcon,
  "CommentCaptionsIcon": CommentCaptionsIcon,
};
