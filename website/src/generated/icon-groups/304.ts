import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LayerGroupIcon } from "iconkit/icons/LayerGroupIcon";
import { LayerGroupMinusIcon } from "iconkit/icons/LayerGroupMinusIcon";
import { LayerGroupPlusIcon } from "iconkit/icons/LayerGroupPlusIcon";
import { LayerIcon } from "iconkit/icons/LayerIcon";
import { LeafHeartIcon } from "iconkit/icons/LeafHeartIcon";
import { LeafIcon } from "iconkit/icons/LeafIcon";
import { LeafMapleIcon } from "iconkit/icons/LeafMapleIcon";
import { LeafOakIcon } from "iconkit/icons/LeafOakIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LayerGroupIcon": LayerGroupIcon,
  "LayerGroupMinusIcon": LayerGroupMinusIcon,
  "LayerGroupPlusIcon": LayerGroupPlusIcon,
  "LayerIcon": LayerIcon,
  "LeafHeartIcon": LeafHeartIcon,
  "LeafIcon": LeafIcon,
  "LeafMapleIcon": LeafMapleIcon,
  "LeafOakIcon": LeafOakIcon,
};
