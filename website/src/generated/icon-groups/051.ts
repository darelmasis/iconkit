import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BinBottlesRecycleIcon } from "iconkit/icons/BinBottlesRecycleIcon";
import { BinIcon } from "iconkit/icons/BinIcon";
import { BinRecycleIcon } from "iconkit/icons/BinRecycleIcon";
import { BinaryCircleCheckIcon } from "iconkit/icons/BinaryCircleCheckIcon";
import { BinaryIcon } from "iconkit/icons/BinaryIcon";
import { BinaryLockIcon } from "iconkit/icons/BinaryLockIcon";
import { BinarySlashIcon } from "iconkit/icons/BinarySlashIcon";
import { BinocularsIcon } from "iconkit/icons/BinocularsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BinBottlesRecycleIcon": BinBottlesRecycleIcon,
  "BinIcon": BinIcon,
  "BinRecycleIcon": BinRecycleIcon,
  "BinaryCircleCheckIcon": BinaryCircleCheckIcon,
  "BinaryIcon": BinaryIcon,
  "BinaryLockIcon": BinaryLockIcon,
  "BinarySlashIcon": BinarySlashIcon,
  "BinocularsIcon": BinocularsIcon,
};
