import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CommentIcon } from "iconkit/icons/CommentIcon";
import { CommentImageIcon } from "iconkit/icons/CommentImageIcon";
import { CommentLinesIcon } from "iconkit/icons/CommentLinesIcon";
import { CommentMedicalIcon } from "iconkit/icons/CommentMedicalIcon";
import { CommentMiddleAltIcon } from "iconkit/icons/CommentMiddleAltIcon";
import { CommentMiddleIcon } from "iconkit/icons/CommentMiddleIcon";
import { CommentMiddleTopAltIcon } from "iconkit/icons/CommentMiddleTopAltIcon";
import { CommentMiddleTopIcon } from "iconkit/icons/CommentMiddleTopIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CommentIcon": CommentIcon,
  "CommentImageIcon": CommentImageIcon,
  "CommentLinesIcon": CommentLinesIcon,
  "CommentMedicalIcon": CommentMedicalIcon,
  "CommentMiddleAltIcon": CommentMiddleAltIcon,
  "CommentMiddleIcon": CommentMiddleIcon,
  "CommentMiddleTopAltIcon": CommentMiddleTopAltIcon,
  "CommentMiddleTopIcon": CommentMiddleTopIcon,
};
