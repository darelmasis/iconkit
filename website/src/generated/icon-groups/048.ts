import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BehanceSquareIcon } from "iconkit/icons/BehanceSquareIcon";
import { BellConciergeIcon } from "iconkit/icons/BellConciergeIcon";
import { BellExclamationIcon } from "iconkit/icons/BellExclamationIcon";
import { BellIcon } from "iconkit/icons/BellIcon";
import { BellOnIcon } from "iconkit/icons/BellOnIcon";
import { BellPlusIcon } from "iconkit/icons/BellPlusIcon";
import { BellRingIcon } from "iconkit/icons/BellRingIcon";
import { BellSchoolIcon } from "iconkit/icons/BellSchoolIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BehanceSquareIcon": BehanceSquareIcon,
  "BellConciergeIcon": BellConciergeIcon,
  "BellExclamationIcon": BellExclamationIcon,
  "BellIcon": BellIcon,
  "BellOnIcon": BellOnIcon,
  "BellPlusIcon": BellPlusIcon,
  "BellRingIcon": BellRingIcon,
  "BellSchoolIcon": BellSchoolIcon,
};
