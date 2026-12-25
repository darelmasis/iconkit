import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CommentMinusIcon } from "iconkit/icons/CommentMinusIcon";
import { CommentMusicIcon } from "iconkit/icons/CommentMusicIcon";
import { CommentNodesIcon } from "iconkit/icons/CommentNodesIcon";
import { CommentPlusIcon } from "iconkit/icons/CommentPlusIcon";
import { CommentQuestionIcon } from "iconkit/icons/CommentQuestionIcon";
import { CommentQuoteIcon } from "iconkit/icons/CommentQuoteIcon";
import { CommentSlashIcon } from "iconkit/icons/CommentSlashIcon";
import { CommentSmileIcon } from "iconkit/icons/CommentSmileIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CommentMinusIcon": CommentMinusIcon,
  "CommentMusicIcon": CommentMusicIcon,
  "CommentNodesIcon": CommentNodesIcon,
  "CommentPlusIcon": CommentPlusIcon,
  "CommentQuestionIcon": CommentQuestionIcon,
  "CommentQuoteIcon": CommentQuoteIcon,
  "CommentSlashIcon": CommentSlashIcon,
  "CommentSmileIcon": CommentSmileIcon,
};
