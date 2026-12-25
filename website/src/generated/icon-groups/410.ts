import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SackDollarIcon } from "iconkit/icons/SackDollarIcon";
import { SackIcon } from "iconkit/icons/SackIcon";
import { SackXmarkIcon } from "iconkit/icons/SackXmarkIcon";
import { SafariIcon } from "iconkit/icons/SafariIcon";
import { SagittariusIcon } from "iconkit/icons/SagittariusIcon";
import { SailboatIcon } from "iconkit/icons/SailboatIcon";
import { SalesforceIcon } from "iconkit/icons/SalesforceIcon";
import { SaltShakerIcon } from "iconkit/icons/SaltShakerIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SackDollarIcon": SackDollarIcon,
  "SackIcon": SackIcon,
  "SackXmarkIcon": SackXmarkIcon,
  "SafariIcon": SafariIcon,
  "SagittariusIcon": SagittariusIcon,
  "SailboatIcon": SailboatIcon,
  "SalesforceIcon": SalesforceIcon,
  "SaltShakerIcon": SaltShakerIcon,
};
