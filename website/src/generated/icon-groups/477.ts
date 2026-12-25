import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TarpDropletIcon } from "iconkit/icons/TarpDropletIcon";
import { TarpIcon } from "iconkit/icons/TarpIcon";
import { TaurusIcon } from "iconkit/icons/TaurusIcon";
import { TaxiBusIcon } from "iconkit/icons/TaxiBusIcon";
import { TeamspeakIcon } from "iconkit/icons/TeamspeakIcon";
import { TeddyBearIcon } from "iconkit/icons/TeddyBearIcon";
import { TeethIcon } from "iconkit/icons/TeethIcon";
import { TeethOpenIcon } from "iconkit/icons/TeethOpenIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TarpDropletIcon": TarpDropletIcon,
  "TarpIcon": TarpIcon,
  "TaurusIcon": TaurusIcon,
  "TaxiBusIcon": TaxiBusIcon,
  "TeamspeakIcon": TeamspeakIcon,
  "TeddyBearIcon": TeddyBearIcon,
  "TeethIcon": TeethIcon,
  "TeethOpenIcon": TeethOpenIcon,
};
