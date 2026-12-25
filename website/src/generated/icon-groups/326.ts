import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MegaportIcon } from "iconkit/icons/MegaportIcon";
import { MelonIcon } from "iconkit/icons/MelonIcon";
import { MelonSliceIcon } from "iconkit/icons/MelonSliceIcon";
import { MemoCircleCheckIcon } from "iconkit/icons/MemoCircleCheckIcon";
import { MemoCircleInfoIcon } from "iconkit/icons/MemoCircleInfoIcon";
import { MemoIcon } from "iconkit/icons/MemoIcon";
import { MemoPadIcon } from "iconkit/icons/MemoPadIcon";
import { MemoryIcon } from "iconkit/icons/MemoryIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MegaportIcon": MegaportIcon,
  "MelonIcon": MelonIcon,
  "MelonSliceIcon": MelonSliceIcon,
  "MemoCircleCheckIcon": MemoCircleCheckIcon,
  "MemoCircleInfoIcon": MemoCircleInfoIcon,
  "MemoIcon": MemoIcon,
  "MemoPadIcon": MemoPadIcon,
  "MemoryIcon": MemoryIcon,
};
