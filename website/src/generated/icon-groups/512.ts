import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UserCrownIcon } from "iconkit/icons/UserCrownIcon";
import { UserDashedIcon } from "iconkit/icons/UserDashedIcon";
import { UserDoctorHairIcon } from "iconkit/icons/UserDoctorHairIcon";
import { UserDoctorHairLongIcon } from "iconkit/icons/UserDoctorHairLongIcon";
import { UserDoctorHairMulletIcon } from "iconkit/icons/UserDoctorHairMulletIcon";
import { UserDoctorIcon } from "iconkit/icons/UserDoctorIcon";
import { UserDoctorMessageIcon } from "iconkit/icons/UserDoctorMessageIcon";
import { UserEditIcon } from "iconkit/icons/UserEditIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UserCrownIcon": UserCrownIcon,
  "UserDashedIcon": UserDashedIcon,
  "UserDoctorHairIcon": UserDoctorHairIcon,
  "UserDoctorHairLongIcon": UserDoctorHairLongIcon,
  "UserDoctorHairMulletIcon": UserDoctorHairMulletIcon,
  "UserDoctorIcon": UserDoctorIcon,
  "UserDoctorMessageIcon": UserDoctorMessageIcon,
  "UserEditIcon": UserEditIcon,
};
