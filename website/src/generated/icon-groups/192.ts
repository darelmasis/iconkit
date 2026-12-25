import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { EtsyIcon } from "iconkit/icons/EtsyIcon";
import { EurIcon } from "iconkit/icons/EurIcon";
import { EurozoneSignIcon } from "iconkit/icons/EurozoneSignIcon";
import { EvernoteIcon } from "iconkit/icons/EvernoteIcon";
import { ExcavatorIcon } from "iconkit/icons/ExcavatorIcon";
import { ExchangeAltIcon } from "iconkit/icons/ExchangeAltIcon";
import { ExclamationIcon } from "iconkit/icons/ExclamationIcon";
import { ExclamationSquareIcon } from "iconkit/icons/ExclamationSquareIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "EtsyIcon": EtsyIcon,
  "EurIcon": EurIcon,
  "EurozoneSignIcon": EurozoneSignIcon,
  "EvernoteIcon": EvernoteIcon,
  "ExcavatorIcon": ExcavatorIcon,
  "ExchangeAltIcon": ExchangeAltIcon,
  "ExclamationIcon": ExclamationIcon,
  "ExclamationSquareIcon": ExclamationSquareIcon,
};
