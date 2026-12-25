import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CircleEIcon } from "iconkit/icons/CircleEIcon";
import { CircleEllipsisIcon } from "iconkit/icons/CircleEllipsisIcon";
import { CircleEllipsisVerticalIcon } from "iconkit/icons/CircleEllipsisVerticalIcon";
import { CircleEnvelopeIcon } from "iconkit/icons/CircleEnvelopeIcon";
import { CircleEqualsIcon } from "iconkit/icons/CircleEqualsIcon";
import { CircleEuroIcon } from "iconkit/icons/CircleEuroIcon";
import { CircleEurozoneIcon } from "iconkit/icons/CircleEurozoneIcon";
import { CircleExclamationCheckIcon } from "iconkit/icons/CircleExclamationCheckIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CircleEIcon": CircleEIcon,
  "CircleEllipsisIcon": CircleEllipsisIcon,
  "CircleEllipsisVerticalIcon": CircleEllipsisVerticalIcon,
  "CircleEnvelopeIcon": CircleEnvelopeIcon,
  "CircleEqualsIcon": CircleEqualsIcon,
  "CircleEuroIcon": CircleEuroIcon,
  "CircleEurozoneIcon": CircleEurozoneIcon,
  "CircleExclamationCheckIcon": CircleExclamationCheckIcon,
};
