import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CommentAltArrowDownIcon } from "iconkit/icons/CommentAltArrowDownIcon";
import { CommentAltArrowUpIcon } from "iconkit/icons/CommentAltArrowUpIcon";
import { CommentAltCaptionsIcon } from "iconkit/icons/CommentAltCaptionsIcon";
import { CommentAltCheckIcon } from "iconkit/icons/CommentAltCheckIcon";
import { CommentAltDollarIcon } from "iconkit/icons/CommentAltDollarIcon";
import { CommentAltDotsIcon } from "iconkit/icons/CommentAltDotsIcon";
import { CommentAltEditIcon } from "iconkit/icons/CommentAltEditIcon";
import { CommentAltExclamationIcon } from "iconkit/icons/CommentAltExclamationIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CommentAltArrowDownIcon": CommentAltArrowDownIcon,
  "CommentAltArrowUpIcon": CommentAltArrowUpIcon,
  "CommentAltCaptionsIcon": CommentAltCaptionsIcon,
  "CommentAltCheckIcon": CommentAltCheckIcon,
  "CommentAltDollarIcon": CommentAltDollarIcon,
  "CommentAltDotsIcon": CommentAltDotsIcon,
  "CommentAltEditIcon": CommentAltEditIcon,
  "CommentAltExclamationIcon": CommentAltExclamationIcon,
};
