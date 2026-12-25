import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { AlarmPlusIcon } from "iconkit/icons/AlarmPlusIcon";
import { AlarmSnoozeIcon } from "iconkit/icons/AlarmSnoozeIcon";
import { AlbumCirclePlusIcon } from "iconkit/icons/AlbumCirclePlusIcon";
import { AlbumCircleUserIcon } from "iconkit/icons/AlbumCircleUserIcon";
import { AlbumCollectionCirclePlusIcon } from "iconkit/icons/AlbumCollectionCirclePlusIcon";
import { AlbumCollectionCircleUserIcon } from "iconkit/icons/AlbumCollectionCircleUserIcon";
import { AlbumCollectionIcon } from "iconkit/icons/AlbumCollectionIcon";
import { AlbumIcon } from "iconkit/icons/AlbumIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "AlarmPlusIcon": AlarmPlusIcon,
  "AlarmSnoozeIcon": AlarmSnoozeIcon,
  "AlbumCirclePlusIcon": AlbumCirclePlusIcon,
  "AlbumCircleUserIcon": AlbumCircleUserIcon,
  "AlbumCollectionCirclePlusIcon": AlbumCollectionCirclePlusIcon,
  "AlbumCollectionCircleUserIcon": AlbumCollectionCircleUserIcon,
  "AlbumCollectionIcon": AlbumCollectionIcon,
  "AlbumIcon": AlbumIcon,
};
