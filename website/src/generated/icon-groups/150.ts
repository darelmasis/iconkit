import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CommentCheckIcon } from "iconkit/icons/CommentCheckIcon";
import { CommentCodeIcon } from "iconkit/icons/CommentCodeIcon";
import { CommentDollarIcon } from "iconkit/icons/CommentDollarIcon";
import { CommentDotIcon } from "iconkit/icons/CommentDotIcon";
import { CommentDotsIcon } from "iconkit/icons/CommentDotsIcon";
import { CommentEditIcon } from "iconkit/icons/CommentEditIcon";
import { CommentExclamationIcon } from "iconkit/icons/CommentExclamationIcon";
import { CommentHeartIcon } from "iconkit/icons/CommentHeartIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CommentCheckIcon": CommentCheckIcon,
  "CommentCodeIcon": CommentCodeIcon,
  "CommentDollarIcon": CommentDollarIcon,
  "CommentDotIcon": CommentDotIcon,
  "CommentDotsIcon": CommentDotsIcon,
  "CommentEditIcon": CommentEditIcon,
  "CommentExclamationIcon": CommentExclamationIcon,
  "CommentHeartIcon": CommentHeartIcon,
};
