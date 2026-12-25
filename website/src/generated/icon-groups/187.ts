import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { EclipseIcon } from "iconkit/icons/EclipseIcon";
import { EdgeIcon } from "iconkit/icons/EdgeIcon";
import { EdgeLegacyIcon } from "iconkit/icons/EdgeLegacyIcon";
import { EditIcon } from "iconkit/icons/EditIcon";
import { EggFriedIcon } from "iconkit/icons/EggFriedIcon";
import { EggIcon } from "iconkit/icons/EggIcon";
import { EggplantIcon } from "iconkit/icons/EggplantIcon";
import { EjectIcon } from "iconkit/icons/EjectIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "EclipseIcon": EclipseIcon,
  "EdgeIcon": EdgeIcon,
  "EdgeLegacyIcon": EdgeLegacyIcon,
  "EditIcon": EditIcon,
  "EggFriedIcon": EggFriedIcon,
  "EggIcon": EggIcon,
  "EggplantIcon": EggplantIcon,
  "EjectIcon": EjectIcon,
};
