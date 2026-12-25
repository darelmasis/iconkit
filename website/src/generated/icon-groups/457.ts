import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SquareYIcon } from "iconkit/icons/SquareYIcon";
import { SquareYenIcon } from "iconkit/icons/SquareYenIcon";
import { SquareYoutubeIcon } from "iconkit/icons/SquareYoutubeIcon";
import { SquareZIcon } from "iconkit/icons/SquareZIcon";
import { SquareaporeDollarIcon } from "iconkit/icons/SquareaporeDollarIcon";
import { SquarespaceIcon } from "iconkit/icons/SquarespaceIcon";
import { SquidIcon } from "iconkit/icons/SquidIcon";
import { SquirrelIcon } from "iconkit/icons/SquirrelIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SquareYIcon": SquareYIcon,
  "SquareYenIcon": SquareYenIcon,
  "SquareYoutubeIcon": SquareYoutubeIcon,
  "SquareZIcon": SquareZIcon,
  "SquareaporeDollarIcon": SquareaporeDollarIcon,
  "SquarespaceIcon": SquarespaceIcon,
  "SquidIcon": SquidIcon,
  "SquirrelIcon": SquirrelIcon,
};
