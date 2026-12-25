import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PersonFallingIcon } from "iconkit/icons/PersonFallingIcon";
import { PersonFromPortalIcon } from "iconkit/icons/PersonFromPortalIcon";
import { PersonGolfingIcon } from "iconkit/icons/PersonGolfingIcon";
import { PersonHalfDressIcon } from "iconkit/icons/PersonHalfDressIcon";
import { PersonHarassingIcon } from "iconkit/icons/PersonHarassingIcon";
import { PersonLimbsWideIcon } from "iconkit/icons/PersonLimbsWideIcon";
import { PersonMeditatingIcon } from "iconkit/icons/PersonMeditatingIcon";
import { PersonMilitaryPointingIcon } from "iconkit/icons/PersonMilitaryPointingIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PersonFallingIcon": PersonFallingIcon,
  "PersonFromPortalIcon": PersonFromPortalIcon,
  "PersonGolfingIcon": PersonGolfingIcon,
  "PersonHalfDressIcon": PersonHalfDressIcon,
  "PersonHarassingIcon": PersonHarassingIcon,
  "PersonLimbsWideIcon": PersonLimbsWideIcon,
  "PersonMeditatingIcon": PersonMeditatingIcon,
  "PersonMilitaryPointingIcon": PersonMilitaryPointingIcon,
};
