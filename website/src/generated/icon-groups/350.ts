import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { OctopusIcon } from "iconkit/icons/OctopusIcon";
import { OdnoklassnikiIcon } from "iconkit/icons/OdnoklassnikiIcon";
import { OdnoklassnikiSquareIcon } from "iconkit/icons/OdnoklassnikiSquareIcon";
import { OdyseeIcon } from "iconkit/icons/OdyseeIcon";
import { OilCanDripIcon } from "iconkit/icons/OilCanDripIcon";
import { OilCanIcon } from "iconkit/icons/OilCanIcon";
import { OilTempIcon } from "iconkit/icons/OilTempIcon";
import { OilWellIcon } from "iconkit/icons/OilWellIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "OctopusIcon": OctopusIcon,
  "OdnoklassnikiIcon": OdnoklassnikiIcon,
  "OdnoklassnikiSquareIcon": OdnoklassnikiSquareIcon,
  "OdyseeIcon": OdyseeIcon,
  "OilCanDripIcon": OilCanDripIcon,
  "OilCanIcon": OilCanIcon,
  "OilTempIcon": OilTempIcon,
  "OilWellIcon": OilWellIcon,
};
