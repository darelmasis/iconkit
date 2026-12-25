import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CloudDrizzleIcon } from "iconkit/icons/CloudDrizzleIcon";
import { CloudExclamationIcon } from "iconkit/icons/CloudExclamationIcon";
import { CloudFogIcon } from "iconkit/icons/CloudFogIcon";
import { CloudHailIcon } from "iconkit/icons/CloudHailIcon";
import { CloudHailMixedIcon } from "iconkit/icons/CloudHailMixedIcon";
import { CloudIcon } from "iconkit/icons/CloudIcon";
import { CloudMeatballIcon } from "iconkit/icons/CloudMeatballIcon";
import { CloudMinusIcon } from "iconkit/icons/CloudMinusIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CloudDrizzleIcon": CloudDrizzleIcon,
  "CloudExclamationIcon": CloudExclamationIcon,
  "CloudFogIcon": CloudFogIcon,
  "CloudHailIcon": CloudHailIcon,
  "CloudHailMixedIcon": CloudHailMixedIcon,
  "CloudIcon": CloudIcon,
  "CloudMeatballIcon": CloudMeatballIcon,
  "CloudMinusIcon": CloudMinusIcon,
};
