import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PersonRunningIcon } from "iconkit/icons/PersonRunningIcon";
import { PersonSeatIcon } from "iconkit/icons/PersonSeatIcon";
import { PersonSeatReclinedIcon } from "iconkit/icons/PersonSeatReclinedIcon";
import { PersonSeatWindowIcon } from "iconkit/icons/PersonSeatWindowIcon";
import { PersonShelterIcon } from "iconkit/icons/PersonShelterIcon";
import { PersonSignIcon } from "iconkit/icons/PersonSignIcon";
import { PersonSimpleIcon } from "iconkit/icons/PersonSimpleIcon";
import { PersonSkatingIcon } from "iconkit/icons/PersonSkatingIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PersonRunningIcon": PersonRunningIcon,
  "PersonSeatIcon": PersonSeatIcon,
  "PersonSeatReclinedIcon": PersonSeatReclinedIcon,
  "PersonSeatWindowIcon": PersonSeatWindowIcon,
  "PersonShelterIcon": PersonShelterIcon,
  "PersonSignIcon": PersonSignIcon,
  "PersonSimpleIcon": PersonSimpleIcon,
  "PersonSkatingIcon": PersonSkatingIcon,
};
