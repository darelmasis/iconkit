import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ShieldCheckIcon } from "iconkit/icons/ShieldCheckIcon";
import { ShieldCrossIcon } from "iconkit/icons/ShieldCrossIcon";
import { ShieldDogIcon } from "iconkit/icons/ShieldDogIcon";
import { ShieldExclamationIcon } from "iconkit/icons/ShieldExclamationIcon";
import { ShieldHeartIcon } from "iconkit/icons/ShieldHeartIcon";
import { ShieldIcon } from "iconkit/icons/ShieldIcon";
import { ShieldKeyholeIcon } from "iconkit/icons/ShieldKeyholeIcon";
import { ShieldMinusIcon } from "iconkit/icons/ShieldMinusIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ShieldCheckIcon": ShieldCheckIcon,
  "ShieldCrossIcon": ShieldCrossIcon,
  "ShieldDogIcon": ShieldDogIcon,
  "ShieldExclamationIcon": ShieldExclamationIcon,
  "ShieldHeartIcon": ShieldHeartIcon,
  "ShieldIcon": ShieldIcon,
  "ShieldKeyholeIcon": ShieldKeyholeIcon,
  "ShieldMinusIcon": ShieldMinusIcon,
};
