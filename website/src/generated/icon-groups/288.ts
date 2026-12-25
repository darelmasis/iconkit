import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ImageSlashIcon } from "iconkit/icons/ImageSlashIcon";
import { ImageStackIcon } from "iconkit/icons/ImageStackIcon";
import { ImageUserIcon } from "iconkit/icons/ImageUserIcon";
import { ImagesIcon } from "iconkit/icons/ImagesIcon";
import { ImagesUserIcon } from "iconkit/icons/ImagesUserIcon";
import { ImdbIcon } from "iconkit/icons/ImdbIcon";
import { InboxArrowDownIcon } from "iconkit/icons/InboxArrowDownIcon";
import { InboxArrowUpIcon } from "iconkit/icons/InboxArrowUpIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ImageSlashIcon": ImageSlashIcon,
  "ImageStackIcon": ImageStackIcon,
  "ImageUserIcon": ImageUserIcon,
  "ImagesIcon": ImagesIcon,
  "ImagesUserIcon": ImagesUserIcon,
  "ImdbIcon": ImdbIcon,
  "InboxArrowDownIcon": InboxArrowDownIcon,
  "InboxArrowUpIcon": InboxArrowUpIcon,
};
