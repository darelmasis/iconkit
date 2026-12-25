import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ObjectsAlignCenterHorizontalIcon } from "iconkit/icons/ObjectsAlignCenterHorizontalIcon";
import { ObjectsAlignCenterVerticalIcon } from "iconkit/icons/ObjectsAlignCenterVerticalIcon";
import { ObjectsAlignLeftIcon } from "iconkit/icons/ObjectsAlignLeftIcon";
import { ObjectsAlignRightIcon } from "iconkit/icons/ObjectsAlignRightIcon";
import { ObjectsAlignTopIcon } from "iconkit/icons/ObjectsAlignTopIcon";
import { ObjectsColumnIcon } from "iconkit/icons/ObjectsColumnIcon";
import { ObsStudioIcon } from "iconkit/icons/ObsStudioIcon";
import { ObsidianIcon } from "iconkit/icons/ObsidianIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ObjectsAlignCenterHorizontalIcon": ObjectsAlignCenterHorizontalIcon,
  "ObjectsAlignCenterVerticalIcon": ObjectsAlignCenterVerticalIcon,
  "ObjectsAlignLeftIcon": ObjectsAlignLeftIcon,
  "ObjectsAlignRightIcon": ObjectsAlignRightIcon,
  "ObjectsAlignTopIcon": ObjectsAlignTopIcon,
  "ObjectsColumnIcon": ObjectsColumnIcon,
  "ObsStudioIcon": ObsStudioIcon,
  "ObsidianIcon": ObsidianIcon,
};
