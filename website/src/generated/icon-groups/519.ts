import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UserVisorIcon } from "iconkit/icons/UserVisorIcon";
import { UserVneckHairIcon } from "iconkit/icons/UserVneckHairIcon";
import { UserVneckHairLongIcon } from "iconkit/icons/UserVneckHairLongIcon";
import { UserVneckHairMulletIcon } from "iconkit/icons/UserVneckHairMulletIcon";
import { UserVneckIcon } from "iconkit/icons/UserVneckIcon";
import { UsersBetweenLinesIcon } from "iconkit/icons/UsersBetweenLinesIcon";
import { UsersCogIcon } from "iconkit/icons/UsersCogIcon";
import { UsersIcon } from "iconkit/icons/UsersIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UserVisorIcon": UserVisorIcon,
  "UserVneckHairIcon": UserVneckHairIcon,
  "UserVneckHairLongIcon": UserVneckHairLongIcon,
  "UserVneckHairMulletIcon": UserVneckHairMulletIcon,
  "UserVneckIcon": UserVneckIcon,
  "UsersBetweenLinesIcon": UsersBetweenLinesIcon,
  "UsersCogIcon": UsersCogIcon,
  "UsersIcon": UsersIcon,
};
