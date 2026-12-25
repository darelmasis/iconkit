import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UtensilsSlashIcon } from "iconkit/icons/UtensilsSlashIcon";
import { UtilityCanIcon } from "iconkit/icons/UtilityCanIcon";
import { UtilityPoleDoubleIcon } from "iconkit/icons/UtilityPoleDoubleIcon";
import { UtilityPoleIcon } from "iconkit/icons/UtilityPoleIcon";
import { VIcon } from "iconkit/icons/VIcon";
import { VaadinIcon } from "iconkit/icons/VaadinIcon";
import { VacuumIcon } from "iconkit/icons/VacuumIcon";
import { VacuumRobotIcon } from "iconkit/icons/VacuumRobotIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UtensilsSlashIcon": UtensilsSlashIcon,
  "UtilityCanIcon": UtilityCanIcon,
  "UtilityPoleDoubleIcon": UtilityPoleDoubleIcon,
  "UtilityPoleIcon": UtilityPoleIcon,
  "VIcon": VIcon,
  "VaadinIcon": VaadinIcon,
  "VacuumIcon": VacuumIcon,
  "VacuumRobotIcon": VacuumRobotIcon,
};
