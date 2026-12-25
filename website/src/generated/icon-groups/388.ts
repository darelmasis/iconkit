import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PooBoltIcon } from "iconkit/icons/PooBoltIcon";
import { PooIcon } from "iconkit/icons/PooIcon";
import { Pool8BallIcon } from "iconkit/icons/Pool8BallIcon";
import { PoopIcon } from "iconkit/icons/PoopIcon";
import { PopcornIcon } from "iconkit/icons/PopcornIcon";
import { PopsicleIcon } from "iconkit/icons/PopsicleIcon";
import { PostageStampIcon } from "iconkit/icons/PostageStampIcon";
import { PostgresqlIcon } from "iconkit/icons/PostgresqlIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PooBoltIcon": PooBoltIcon,
  "PooIcon": PooIcon,
  "Pool8BallIcon": Pool8BallIcon,
  "PoopIcon": PoopIcon,
  "PopcornIcon": PopcornIcon,
  "PopsicleIcon": PopsicleIcon,
  "PostageStampIcon": PostageStampIcon,
  "PostgresqlIcon": PostgresqlIcon,
};
