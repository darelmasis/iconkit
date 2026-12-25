import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GiftIcon } from "iconkit/icons/GiftIcon";
import { GiftsIcon } from "iconkit/icons/GiftsIcon";
import { GingerbreadManIcon } from "iconkit/icons/GingerbreadManIcon";
import { GitAltIcon } from "iconkit/icons/GitAltIcon";
import { GitIcon } from "iconkit/icons/GitIcon";
import { GitSquareIcon } from "iconkit/icons/GitSquareIcon";
import { GiteeIcon } from "iconkit/icons/GiteeIcon";
import { GithubAltIcon } from "iconkit/icons/GithubAltIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GiftIcon": GiftIcon,
  "GiftsIcon": GiftsIcon,
  "GingerbreadManIcon": GingerbreadManIcon,
  "GitAltIcon": GitAltIcon,
  "GitIcon": GitIcon,
  "GitSquareIcon": GitSquareIcon,
  "GiteeIcon": GiteeIcon,
  "GithubAltIcon": GithubAltIcon,
};
