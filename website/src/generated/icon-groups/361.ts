import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PenAltIcon } from "iconkit/icons/PenAltIcon";
import { PenAltSlashIcon } from "iconkit/icons/PenAltSlashIcon";
import { PenCircleIcon } from "iconkit/icons/PenCircleIcon";
import { PenFancyIcon } from "iconkit/icons/PenFancyIcon";
import { PenFancySlashIcon } from "iconkit/icons/PenFancySlashIcon";
import { PenFieldIcon } from "iconkit/icons/PenFieldIcon";
import { PenIcon } from "iconkit/icons/PenIcon";
import { PenLineIcon } from "iconkit/icons/PenLineIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PenAltIcon": PenAltIcon,
  "PenAltSlashIcon": PenAltSlashIcon,
  "PenCircleIcon": PenCircleIcon,
  "PenFancyIcon": PenFancyIcon,
  "PenFancySlashIcon": PenFancySlashIcon,
  "PenFieldIcon": PenFieldIcon,
  "PenIcon": PenIcon,
  "PenLineIcon": PenLineIcon,
};
