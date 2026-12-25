import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CircleYenIcon } from "iconkit/icons/CircleYenIcon";
import { CircleZIcon } from "iconkit/icons/CircleZIcon";
import { CircleZulipIcon } from "iconkit/icons/CircleZulipIcon";
import { CircleaporeDollarIcon } from "iconkit/icons/CircleaporeDollarIcon";
import { CirclesOverlap3Icon } from "iconkit/icons/CirclesOverlap3Icon";
import { CirclesOverlapIcon } from "iconkit/icons/CirclesOverlapIcon";
import { CitrusIcon } from "iconkit/icons/CitrusIcon";
import { CitrusSliceIcon } from "iconkit/icons/CitrusSliceIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CircleYenIcon": CircleYenIcon,
  "CircleZIcon": CircleZIcon,
  "CircleZulipIcon": CircleZulipIcon,
  "CircleaporeDollarIcon": CircleaporeDollarIcon,
  "CirclesOverlap3Icon": CirclesOverlap3Icon,
  "CirclesOverlapIcon": CirclesOverlapIcon,
  "CitrusIcon": CitrusIcon,
  "CitrusSliceIcon": CitrusSliceIcon,
};
