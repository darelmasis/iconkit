import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ValueAbsoluteIcon } from "iconkit/icons/ValueAbsoluteIcon";
import { VanIcon } from "iconkit/icons/VanIcon";
import { VaultIcon } from "iconkit/icons/VaultIcon";
import { VenmoIcon } from "iconkit/icons/VenmoIcon";
import { VenmoVIcon } from "iconkit/icons/VenmoVIcon";
import { VentDamperIcon } from "iconkit/icons/VentDamperIcon";
import { VenusDoubleIcon } from "iconkit/icons/VenusDoubleIcon";
import { VenusIcon } from "iconkit/icons/VenusIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ValueAbsoluteIcon": ValueAbsoluteIcon,
  "VanIcon": VanIcon,
  "VaultIcon": VaultIcon,
  "VenmoIcon": VenmoIcon,
  "VenmoVIcon": VenmoVIcon,
  "VentDamperIcon": VentDamperIcon,
  "VenusDoubleIcon": VenusDoubleIcon,
  "VenusIcon": VenusIcon,
};
