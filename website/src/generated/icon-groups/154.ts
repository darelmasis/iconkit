import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CommentsQuestionCheckIcon } from "iconkit/icons/CommentsQuestionCheckIcon";
import { CommentsQuestionIcon } from "iconkit/icons/CommentsQuestionIcon";
import { CompactDiscIcon } from "iconkit/icons/CompactDiscIcon";
import { CompassDraftingIcon } from "iconkit/icons/CompassDraftingIcon";
import { CompassIcon } from "iconkit/icons/CompassIcon";
import { CompassSlashIcon } from "iconkit/icons/CompassSlashIcon";
import { CompressAltIcon } from "iconkit/icons/CompressAltIcon";
import { CompressArrowsAltIcon } from "iconkit/icons/CompressArrowsAltIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CommentsQuestionCheckIcon": CommentsQuestionCheckIcon,
  "CommentsQuestionIcon": CommentsQuestionIcon,
  "CompactDiscIcon": CompactDiscIcon,
  "CompassDraftingIcon": CompassDraftingIcon,
  "CompassIcon": CompassIcon,
  "CompassSlashIcon": CompassSlashIcon,
  "CompressAltIcon": CompressAltIcon,
  "CompressArrowsAltIcon": CompressArrowsAltIcon,
};
