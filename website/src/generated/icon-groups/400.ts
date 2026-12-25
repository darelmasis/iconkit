import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { RedditIcon } from "iconkit/icons/RedditIcon";
import { RedditSquareIcon } from "iconkit/icons/RedditSquareIcon";
import { RedhatIcon } from "iconkit/icons/RedhatIcon";
import { RedoAltIcon } from "iconkit/icons/RedoAltIcon";
import { ReelIcon } from "iconkit/icons/ReelIcon";
import { ReflectBothIcon } from "iconkit/icons/ReflectBothIcon";
import { ReflectHorizontalIcon } from "iconkit/icons/ReflectHorizontalIcon";
import { ReflectVerticalIcon } from "iconkit/icons/ReflectVerticalIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "RedditIcon": RedditIcon,
  "RedditSquareIcon": RedditSquareIcon,
  "RedhatIcon": RedhatIcon,
  "RedoAltIcon": RedoAltIcon,
  "ReelIcon": ReelIcon,
  "ReflectBothIcon": ReflectBothIcon,
  "ReflectHorizontalIcon": ReflectHorizontalIcon,
  "ReflectVerticalIcon": ReflectVerticalIcon,
};
