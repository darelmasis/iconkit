import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PeopleGroupIcon } from "iconkit/icons/PeopleGroupIcon";
import { PeopleIcon } from "iconkit/icons/PeopleIcon";
import { PeopleLineIcon } from "iconkit/icons/PeopleLineIcon";
import { PeoplePantsIcon } from "iconkit/icons/PeoplePantsIcon";
import { PeoplePantsSimpleIcon } from "iconkit/icons/PeoplePantsSimpleIcon";
import { PeoplePullingIcon } from "iconkit/icons/PeoplePullingIcon";
import { PeopleRobberyIcon } from "iconkit/icons/PeopleRobberyIcon";
import { PeopleRoofIcon } from "iconkit/icons/PeopleRoofIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PeopleGroupIcon": PeopleGroupIcon,
  "PeopleIcon": PeopleIcon,
  "PeopleLineIcon": PeopleLineIcon,
  "PeoplePantsIcon": PeoplePantsIcon,
  "PeoplePantsSimpleIcon": PeoplePantsSimpleIcon,
  "PeoplePullingIcon": PeoplePullingIcon,
  "PeopleRobberyIcon": PeopleRobberyIcon,
  "PeopleRoofIcon": PeopleRoofIcon,
};
