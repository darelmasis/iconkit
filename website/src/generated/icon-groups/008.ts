import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { AngleDoubleRightIcon } from "iconkit/icons/AngleDoubleRightIcon";
import { AngleDoubleUpIcon } from "iconkit/icons/AngleDoubleUpIcon";
import { AngleDownIcon } from "iconkit/icons/AngleDownIcon";
import { AngleIcon } from "iconkit/icons/AngleIcon";
import { AngleLeftIcon } from "iconkit/icons/AngleLeftIcon";
import { AngleRightIcon } from "iconkit/icons/AngleRightIcon";
import { AngleUpIcon } from "iconkit/icons/AngleUpIcon";
import { AnglesUpDownIcon } from "iconkit/icons/AnglesUpDownIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "AngleDoubleRightIcon": AngleDoubleRightIcon,
  "AngleDoubleUpIcon": AngleDoubleUpIcon,
  "AngleDownIcon": AngleDownIcon,
  "AngleIcon": AngleIcon,
  "AngleLeftIcon": AngleLeftIcon,
  "AngleRightIcon": AngleRightIcon,
  "AngleUpIcon": AngleUpIcon,
  "AnglesUpDownIcon": AnglesUpDownIcon,
};
