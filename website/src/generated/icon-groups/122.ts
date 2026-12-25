import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CirclePIcon } from "iconkit/icons/CirclePIcon";
import { CircleParkingIcon } from "iconkit/icons/CircleParkingIcon";
import { CirclePauseIcon } from "iconkit/icons/CirclePauseIcon";
import { CirclePeruvianSolesIcon } from "iconkit/icons/CirclePeruvianSolesIcon";
import { CirclePesetaIcon } from "iconkit/icons/CirclePesetaIcon";
import { CirclePesoIcon } from "iconkit/icons/CirclePesoIcon";
import { CirclePhoneFlipIcon } from "iconkit/icons/CirclePhoneFlipIcon";
import { CirclePhoneHangupIcon } from "iconkit/icons/CirclePhoneHangupIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CirclePIcon": CirclePIcon,
  "CircleParkingIcon": CircleParkingIcon,
  "CirclePauseIcon": CirclePauseIcon,
  "CirclePeruvianSolesIcon": CirclePeruvianSolesIcon,
  "CirclePesetaIcon": CirclePesetaIcon,
  "CirclePesoIcon": CirclePesoIcon,
  "CirclePhoneFlipIcon": CirclePhoneFlipIcon,
  "CirclePhoneHangupIcon": CirclePhoneHangupIcon,
};
