import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CircleStopIcon } from "iconkit/icons/CircleStopIcon";
import { CircleSwedishKronaIcon } from "iconkit/icons/CircleSwedishKronaIcon";
import { CircleTIcon } from "iconkit/icons/CircleTIcon";
import { CircleTengeIcon } from "iconkit/icons/CircleTengeIcon";
import { CircleThreeQuartersIcon } from "iconkit/icons/CircleThreeQuartersIcon";
import { CircleThreeQuartersStrokeIcon } from "iconkit/icons/CircleThreeQuartersStrokeIcon";
import { CircleTrashIcon } from "iconkit/icons/CircleTrashIcon";
import { CircleTugrikIcon } from "iconkit/icons/CircleTugrikIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CircleStopIcon": CircleStopIcon,
  "CircleSwedishKronaIcon": CircleSwedishKronaIcon,
  "CircleTIcon": CircleTIcon,
  "CircleTengeIcon": CircleTengeIcon,
  "CircleThreeQuartersIcon": CircleThreeQuartersIcon,
  "CircleThreeQuartersStrokeIcon": CircleThreeQuartersStrokeIcon,
  "CircleTrashIcon": CircleTrashIcon,
  "CircleTugrikIcon": CircleTugrikIcon,
};
