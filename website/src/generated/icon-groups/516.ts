import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UserPilotHairLongIcon } from "iconkit/icons/UserPilotHairLongIcon";
import { UserPilotIcon } from "iconkit/icons/UserPilotIcon";
import { UserPilotTieHairLongIcon } from "iconkit/icons/UserPilotTieHairLongIcon";
import { UserPilotTieIcon } from "iconkit/icons/UserPilotTieIcon";
import { UserPlusIcon } from "iconkit/icons/UserPlusIcon";
import { UserPoliceHairLongIcon } from "iconkit/icons/UserPoliceHairLongIcon";
import { UserPoliceIcon } from "iconkit/icons/UserPoliceIcon";
import { UserPoliceTieHairLongIcon } from "iconkit/icons/UserPoliceTieHairLongIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UserPilotHairLongIcon": UserPilotHairLongIcon,
  "UserPilotIcon": UserPilotIcon,
  "UserPilotTieHairLongIcon": UserPilotTieHairLongIcon,
  "UserPilotTieIcon": UserPilotTieIcon,
  "UserPlusIcon": UserPlusIcon,
  "UserPoliceHairLongIcon": UserPoliceHairLongIcon,
  "UserPoliceIcon": UserPoliceIcon,
  "UserPoliceTieHairLongIcon": UserPoliceTieHairLongIcon,
};
