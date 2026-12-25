import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MedalIcon } from "iconkit/icons/MedalIcon";
import { MedappsIcon } from "iconkit/icons/MedappsIcon";
import { MediumIcon } from "iconkit/icons/MediumIcon";
import { MedkitIcon } from "iconkit/icons/MedkitIcon";
import { MedrtIcon } from "iconkit/icons/MedrtIcon";
import { MeerkatIcon } from "iconkit/icons/MeerkatIcon";
import { MeetupIcon } from "iconkit/icons/MeetupIcon";
import { MegaphoneIcon } from "iconkit/icons/MegaphoneIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MedalIcon": MedalIcon,
  "MedappsIcon": MedappsIcon,
  "MediumIcon": MediumIcon,
  "MedkitIcon": MedkitIcon,
  "MedrtIcon": MedrtIcon,
  "MeerkatIcon": MeerkatIcon,
  "MeetupIcon": MeetupIcon,
  "MegaphoneIcon": MegaphoneIcon,
};
