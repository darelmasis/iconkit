import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BookArrowRightIcon } from "iconkit/icons/BookArrowRightIcon";
import { BookArrowUpIcon } from "iconkit/icons/BookArrowUpIcon";
import { BookBookmarkIcon } from "iconkit/icons/BookBookmarkIcon";
import { BookCircleArrowRightIcon } from "iconkit/icons/BookCircleArrowRightIcon";
import { BookCircleArrowUpIcon } from "iconkit/icons/BookCircleArrowUpIcon";
import { BookCircleIcon } from "iconkit/icons/BookCircleIcon";
import { BookCopyIcon } from "iconkit/icons/BookCopyIcon";
import { BookDeadIcon } from "iconkit/icons/BookDeadIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BookArrowRightIcon": BookArrowRightIcon,
  "BookArrowUpIcon": BookArrowUpIcon,
  "BookBookmarkIcon": BookBookmarkIcon,
  "BookCircleArrowRightIcon": BookCircleArrowRightIcon,
  "BookCircleArrowUpIcon": BookCircleArrowUpIcon,
  "BookCircleIcon": BookCircleIcon,
  "BookCopyIcon": BookCopyIcon,
  "BookDeadIcon": BookDeadIcon,
};
