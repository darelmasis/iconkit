import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PencilLineIcon } from "iconkit/icons/PencilLineIcon";
import { PencilMechanicalIcon } from "iconkit/icons/PencilMechanicalIcon";
import { PencilSlashIcon } from "iconkit/icons/PencilSlashIcon";
import { PentagonIcon } from "iconkit/icons/PentagonIcon";
import { PeopleArrowsIcon } from "iconkit/icons/PeopleArrowsIcon";
import { PeopleCarryIcon } from "iconkit/icons/PeopleCarryIcon";
import { PeopleDressIcon } from "iconkit/icons/PeopleDressIcon";
import { PeopleDressSimpleIcon } from "iconkit/icons/PeopleDressSimpleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PencilLineIcon": PencilLineIcon,
  "PencilMechanicalIcon": PencilMechanicalIcon,
  "PencilSlashIcon": PencilSlashIcon,
  "PentagonIcon": PentagonIcon,
  "PeopleArrowsIcon": PeopleArrowsIcon,
  "PeopleCarryIcon": PeopleCarryIcon,
  "PeopleDressIcon": PeopleDressIcon,
  "PeopleDressSimpleIcon": PeopleDressSimpleIcon,
};
