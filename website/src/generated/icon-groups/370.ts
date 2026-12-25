import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PersonMilitaryRifleIcon } from "iconkit/icons/PersonMilitaryRifleIcon";
import { PersonMilitaryToPersonIcon } from "iconkit/icons/PersonMilitaryToPersonIcon";
import { PersonPinballIcon } from "iconkit/icons/PersonPinballIcon";
import { PersonPrayingIcon } from "iconkit/icons/PersonPrayingIcon";
import { PersonPregnantIcon } from "iconkit/icons/PersonPregnantIcon";
import { PersonRaysIcon } from "iconkit/icons/PersonRaysIcon";
import { PersonRifleIcon } from "iconkit/icons/PersonRifleIcon";
import { PersonRunningFastIcon } from "iconkit/icons/PersonRunningFastIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PersonMilitaryRifleIcon": PersonMilitaryRifleIcon,
  "PersonMilitaryToPersonIcon": PersonMilitaryToPersonIcon,
  "PersonPinballIcon": PersonPinballIcon,
  "PersonPrayingIcon": PersonPrayingIcon,
  "PersonPregnantIcon": PersonPregnantIcon,
  "PersonRaysIcon": PersonRaysIcon,
  "PersonRifleIcon": PersonRifleIcon,
  "PersonRunningFastIcon": PersonRunningFastIcon,
};
