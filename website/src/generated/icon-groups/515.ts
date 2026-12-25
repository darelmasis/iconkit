import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UserMessageIcon } from "iconkit/icons/UserMessageIcon";
import { UserMicrophoneIcon } from "iconkit/icons/UserMicrophoneIcon";
import { UserMinusIcon } from "iconkit/icons/UserMinusIcon";
import { UserMusicIcon } from "iconkit/icons/UserMusicIcon";
import { UserNinjaIcon } from "iconkit/icons/UserNinjaIcon";
import { UserNurseHairIcon } from "iconkit/icons/UserNurseHairIcon";
import { UserNurseHairLongIcon } from "iconkit/icons/UserNurseHairLongIcon";
import { UserNurseIcon } from "iconkit/icons/UserNurseIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UserMessageIcon": UserMessageIcon,
  "UserMicrophoneIcon": UserMicrophoneIcon,
  "UserMinusIcon": UserMinusIcon,
  "UserMusicIcon": UserMusicIcon,
  "UserNinjaIcon": UserNinjaIcon,
  "UserNurseHairIcon": UserNurseHairIcon,
  "UserNurseHairLongIcon": UserNurseHairLongIcon,
  "UserNurseIcon": UserNurseIcon,
};
