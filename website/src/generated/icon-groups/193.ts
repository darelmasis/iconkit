import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ExclamationTriangleIcon } from "iconkit/icons/ExclamationTriangleIcon";
import { ExpandAltIcon } from "iconkit/icons/ExpandAltIcon";
import { ExpandArrowsAltIcon } from "iconkit/icons/ExpandArrowsAltIcon";
import { ExpandIcon } from "iconkit/icons/ExpandIcon";
import { ExpandWideIcon } from "iconkit/icons/ExpandWideIcon";
import { ExpeditedsslIcon } from "iconkit/icons/ExpeditedsslIcon";
import { ExplodingHeadIcon } from "iconkit/icons/ExplodingHeadIcon";
import { ExplosionIcon } from "iconkit/icons/ExplosionIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ExclamationTriangleIcon": ExclamationTriangleIcon,
  "ExpandAltIcon": ExpandAltIcon,
  "ExpandArrowsAltIcon": ExpandArrowsAltIcon,
  "ExpandIcon": ExpandIcon,
  "ExpandWideIcon": ExpandWideIcon,
  "ExpeditedsslIcon": ExpeditedsslIcon,
  "ExplodingHeadIcon": ExplodingHeadIcon,
  "ExplosionIcon": ExplosionIcon,
};
