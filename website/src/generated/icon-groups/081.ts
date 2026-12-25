import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CalculatorAltIcon } from "iconkit/icons/CalculatorAltIcon";
import { CalculatorIcon } from "iconkit/icons/CalculatorIcon";
import { CalendarAltIcon } from "iconkit/icons/CalendarAltIcon";
import { CalendarArrowDownIcon } from "iconkit/icons/CalendarArrowDownIcon";
import { CalendarArrowUpIcon } from "iconkit/icons/CalendarArrowUpIcon";
import { CalendarCheckIcon } from "iconkit/icons/CalendarCheckIcon";
import { CalendarCircleExclamationIcon } from "iconkit/icons/CalendarCircleExclamationIcon";
import { CalendarCircleIcon } from "iconkit/icons/CalendarCircleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CalculatorAltIcon": CalculatorAltIcon,
  "CalculatorIcon": CalculatorIcon,
  "CalendarAltIcon": CalendarAltIcon,
  "CalendarArrowDownIcon": CalendarArrowDownIcon,
  "CalendarArrowUpIcon": CalendarArrowUpIcon,
  "CalendarCheckIcon": CalendarCheckIcon,
  "CalendarCircleExclamationIcon": CalendarCircleExclamationIcon,
  "CalendarCircleIcon": CalendarCircleIcon,
};
