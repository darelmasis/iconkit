import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CommentAltIcon } from "iconkit/icons/CommentAltIcon";
import { CommentAltImageIcon } from "iconkit/icons/CommentAltImageIcon";
import { CommentAltLinesIcon } from "iconkit/icons/CommentAltLinesIcon";
import { CommentAltMedicalIcon } from "iconkit/icons/CommentAltMedicalIcon";
import { CommentAltMinusIcon } from "iconkit/icons/CommentAltMinusIcon";
import { CommentAltMusicIcon } from "iconkit/icons/CommentAltMusicIcon";
import { CommentAltPlusIcon } from "iconkit/icons/CommentAltPlusIcon";
import { CommentAltQuoteIcon } from "iconkit/icons/CommentAltQuoteIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CommentAltIcon": CommentAltIcon,
  "CommentAltImageIcon": CommentAltImageIcon,
  "CommentAltLinesIcon": CommentAltLinesIcon,
  "CommentAltMedicalIcon": CommentAltMedicalIcon,
  "CommentAltMinusIcon": CommentAltMinusIcon,
  "CommentAltMusicIcon": CommentAltMusicIcon,
  "CommentAltPlusIcon": CommentAltPlusIcon,
  "CommentAltQuoteIcon": CommentAltQuoteIcon,
};
