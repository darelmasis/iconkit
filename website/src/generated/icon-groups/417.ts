import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SectionIcon } from "iconkit/icons/SectionIcon";
import { SeedlingIcon } from "iconkit/icons/SeedlingIcon";
import { SellcastIcon } from "iconkit/icons/SellcastIcon";
import { SellsyIcon } from "iconkit/icons/SellsyIcon";
import { SemicolonIcon } from "iconkit/icons/SemicolonIcon";
import { SendBackIcon } from "iconkit/icons/SendBackIcon";
import { SendBackwardIcon } from "iconkit/icons/SendBackwardIcon";
import { SensorAlertIcon } from "iconkit/icons/SensorAlertIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SectionIcon": SectionIcon,
  "SeedlingIcon": SeedlingIcon,
  "SellcastIcon": SellcastIcon,
  "SellsyIcon": SellsyIcon,
  "SemicolonIcon": SemicolonIcon,
  "SendBackIcon": SendBackIcon,
  "SendBackwardIcon": SendBackwardIcon,
  "SensorAlertIcon": SensorAlertIcon,
};
