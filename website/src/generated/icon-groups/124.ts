import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CircleQuestionIcon } from "iconkit/icons/CircleQuestionIcon";
import { CircleRIcon } from "iconkit/icons/CircleRIcon";
import { CircleRadiationIcon } from "iconkit/icons/CircleRadiationIcon";
import { CircleRenminbiIcon } from "iconkit/icons/CircleRenminbiIcon";
import { CircleRubleIcon } from "iconkit/icons/CircleRubleIcon";
import { CircleRupeeIcon } from "iconkit/icons/CircleRupeeIcon";
import { CircleRupiahIcon } from "iconkit/icons/CircleRupiahIcon";
import { CircleSIcon } from "iconkit/icons/CircleSIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CircleQuestionIcon": CircleQuestionIcon,
  "CircleRIcon": CircleRIcon,
  "CircleRadiationIcon": CircleRadiationIcon,
  "CircleRenminbiIcon": CircleRenminbiIcon,
  "CircleRubleIcon": CircleRubleIcon,
  "CircleRupeeIcon": CircleRupeeIcon,
  "CircleRupiahIcon": CircleRupiahIcon,
  "CircleSIcon": CircleSIcon,
};
