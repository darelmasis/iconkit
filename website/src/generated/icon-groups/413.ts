import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SchlixIcon } from "iconkit/icons/SchlixIcon";
import { SchoolCircleCheckIcon } from "iconkit/icons/SchoolCircleCheckIcon";
import { SchoolCircleExclamationIcon } from "iconkit/icons/SchoolCircleExclamationIcon";
import { SchoolCircleXmarkIcon } from "iconkit/icons/SchoolCircleXmarkIcon";
import { SchoolFlagIcon } from "iconkit/icons/SchoolFlagIcon";
import { SchoolIcon } from "iconkit/icons/SchoolIcon";
import { SchoolLockIcon } from "iconkit/icons/SchoolLockIcon";
import { SchoolUnlockIcon } from "iconkit/icons/SchoolUnlockIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SchlixIcon": SchlixIcon,
  "SchoolCircleCheckIcon": SchoolCircleCheckIcon,
  "SchoolCircleExclamationIcon": SchoolCircleExclamationIcon,
  "SchoolCircleXmarkIcon": SchoolCircleXmarkIcon,
  "SchoolFlagIcon": SchoolFlagIcon,
  "SchoolIcon": SchoolIcon,
  "SchoolLockIcon": SchoolLockIcon,
  "SchoolUnlockIcon": SchoolUnlockIcon,
};
