import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { InboxFullIcon } from "iconkit/icons/InboxFullIcon";
import { InboxIcon } from "iconkit/icons/InboxIcon";
import { InboxesIcon } from "iconkit/icons/InboxesIcon";
import { IndentIcon } from "iconkit/icons/IndentIcon";
import { IndianRupeeIcon } from "iconkit/icons/IndianRupeeIcon";
import { IndustryAltIcon } from "iconkit/icons/IndustryAltIcon";
import { IndustryIcon } from "iconkit/icons/IndustryIcon";
import { InfinityIcon } from "iconkit/icons/InfinityIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "InboxFullIcon": InboxFullIcon,
  "InboxIcon": InboxIcon,
  "InboxesIcon": InboxesIcon,
  "IndentIcon": IndentIcon,
  "IndianRupeeIcon": IndianRupeeIcon,
  "IndustryAltIcon": IndustryAltIcon,
  "IndustryIcon": IndustryIcon,
  "InfinityIcon": InfinityIcon,
};
