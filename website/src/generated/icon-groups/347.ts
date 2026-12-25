import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { OarsIcon } from "iconkit/icons/OarsIcon";
import { ObjectExcludeIcon } from "iconkit/icons/ObjectExcludeIcon";
import { ObjectGroupIcon } from "iconkit/icons/ObjectGroupIcon";
import { ObjectIntersectIcon } from "iconkit/icons/ObjectIntersectIcon";
import { ObjectSubtractIcon } from "iconkit/icons/ObjectSubtractIcon";
import { ObjectUngroupIcon } from "iconkit/icons/ObjectUngroupIcon";
import { ObjectUnionIcon } from "iconkit/icons/ObjectUnionIcon";
import { ObjectsAlignBottomIcon } from "iconkit/icons/ObjectsAlignBottomIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "OarsIcon": OarsIcon,
  "ObjectExcludeIcon": ObjectExcludeIcon,
  "ObjectGroupIcon": ObjectGroupIcon,
  "ObjectIntersectIcon": ObjectIntersectIcon,
  "ObjectSubtractIcon": ObjectSubtractIcon,
  "ObjectUngroupIcon": ObjectUngroupIcon,
  "ObjectUnionIcon": ObjectUnionIcon,
  "ObjectsAlignBottomIcon": ObjectsAlignBottomIcon,
};
