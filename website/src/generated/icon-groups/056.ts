import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BoltIcon } from "iconkit/icons/BoltIcon";
import { BoltLightningIcon } from "iconkit/icons/BoltLightningIcon";
import { BoltSlashIcon } from "iconkit/icons/BoltSlashIcon";
import { BombIcon } from "iconkit/icons/BombIcon";
import { BoneBreakIcon } from "iconkit/icons/BoneBreakIcon";
import { BoneIcon } from "iconkit/icons/BoneIcon";
import { BongIcon } from "iconkit/icons/BongIcon";
import { BookAltIcon } from "iconkit/icons/BookAltIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BoltIcon": BoltIcon,
  "BoltLightningIcon": BoltLightningIcon,
  "BoltSlashIcon": BoltSlashIcon,
  "BombIcon": BombIcon,
  "BoneBreakIcon": BoneBreakIcon,
  "BoneIcon": BoneIcon,
  "BongIcon": BongIcon,
  "BookAltIcon": BookAltIcon,
};
