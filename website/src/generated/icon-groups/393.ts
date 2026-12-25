import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { QuoraIcon } from "iconkit/icons/QuoraIcon";
import { QuoteLeftIcon } from "iconkit/icons/QuoteLeftIcon";
import { QuoteRightIcon } from "iconkit/icons/QuoteRightIcon";
import { QuotesIcon } from "iconkit/icons/QuotesIcon";
import { RIcon } from "iconkit/icons/RIcon";
import { RProjectIcon } from "iconkit/icons/RProjectIcon";
import { RabbitFastIcon } from "iconkit/icons/RabbitFastIcon";
import { RabbitIcon } from "iconkit/icons/RabbitIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "QuoraIcon": QuoraIcon,
  "QuoteLeftIcon": QuoteLeftIcon,
  "QuoteRightIcon": QuoteRightIcon,
  "QuotesIcon": QuotesIcon,
  "RIcon": RIcon,
  "RProjectIcon": RProjectIcon,
  "RabbitFastIcon": RabbitFastIcon,
  "RabbitIcon": RabbitIcon,
};
