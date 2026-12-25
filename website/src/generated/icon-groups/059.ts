import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BookOpenLinesIcon } from "iconkit/icons/BookOpenLinesIcon";
import { BookOpenReaderIcon } from "iconkit/icons/BookOpenReaderIcon";
import { BookQuranIcon } from "iconkit/icons/BookQuranIcon";
import { BookSparklesIcon } from "iconkit/icons/BookSparklesIcon";
import { BookSpineIcon } from "iconkit/icons/BookSpineIcon";
import { BookTanakhIcon } from "iconkit/icons/BookTanakhIcon";
import { BookUserIcon } from "iconkit/icons/BookUserIcon";
import { BookmarkCircleIcon } from "iconkit/icons/BookmarkCircleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BookOpenLinesIcon": BookOpenLinesIcon,
  "BookOpenReaderIcon": BookOpenReaderIcon,
  "BookQuranIcon": BookQuranIcon,
  "BookSparklesIcon": BookSparklesIcon,
  "BookSpineIcon": BookSpineIcon,
  "BookTanakhIcon": BookTanakhIcon,
  "BookUserIcon": BookUserIcon,
  "BookmarkCircleIcon": BookmarkCircleIcon,
};
