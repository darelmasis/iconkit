import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { OctagonCheckIcon } from "iconkit/icons/OctagonCheckIcon";
import { OctagonDivideIcon } from "iconkit/icons/OctagonDivideIcon";
import { OctagonEqualsIcon } from "iconkit/icons/OctagonEqualsIcon";
import { OctagonExclamationIcon } from "iconkit/icons/OctagonExclamationIcon";
import { OctagonIcon } from "iconkit/icons/OctagonIcon";
import { OctagonPlusIcon } from "iconkit/icons/OctagonPlusIcon";
import { OctagonXmarkIcon } from "iconkit/icons/OctagonXmarkIcon";
import { OctopusDeployIcon } from "iconkit/icons/OctopusDeployIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "OctagonCheckIcon": OctagonCheckIcon,
  "OctagonDivideIcon": OctagonDivideIcon,
  "OctagonEqualsIcon": OctagonEqualsIcon,
  "OctagonExclamationIcon": OctagonExclamationIcon,
  "OctagonIcon": OctagonIcon,
  "OctagonPlusIcon": OctagonPlusIcon,
  "OctagonXmarkIcon": OctagonXmarkIcon,
  "OctopusDeployIcon": OctopusDeployIcon,
};
