import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LocationQuestionIcon } from "iconkit/icons/LocationQuestionIcon";
import { LocationSmileIcon } from "iconkit/icons/LocationSmileIcon";
import { LocationXmarkIcon } from "iconkit/icons/LocationXmarkIcon";
import { LockAIcon } from "iconkit/icons/LockAIcon";
import { LockAltIcon } from "iconkit/icons/LockAltIcon";
import { LockHashtagIcon } from "iconkit/icons/LockHashtagIcon";
import { LockIcon } from "iconkit/icons/LockIcon";
import { LockKeyholeOpenIcon } from "iconkit/icons/LockKeyholeOpenIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LocationQuestionIcon": LocationQuestionIcon,
  "LocationSmileIcon": LocationSmileIcon,
  "LocationXmarkIcon": LocationXmarkIcon,
  "LockAIcon": LockAIcon,
  "LockAltIcon": LockAltIcon,
  "LockHashtagIcon": LockHashtagIcon,
  "LockIcon": LockIcon,
  "LockKeyholeOpenIcon": LockKeyholeOpenIcon,
};
