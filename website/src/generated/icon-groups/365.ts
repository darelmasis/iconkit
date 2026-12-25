import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PeopleSimpleIcon } from "iconkit/icons/PeopleSimpleIcon";
import { PepperHotIcon } from "iconkit/icons/PepperHotIcon";
import { PepperIcon } from "iconkit/icons/PepperIcon";
import { PerbyteIcon } from "iconkit/icons/PerbyteIcon";
import { PercentIcon } from "iconkit/icons/PercentIcon";
import { PeriodIcon } from "iconkit/icons/PeriodIcon";
import { PeriscopeIcon } from "iconkit/icons/PeriscopeIcon";
import { PersonArmsRaisedIcon } from "iconkit/icons/PersonArmsRaisedIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PeopleSimpleIcon": PeopleSimpleIcon,
  "PepperHotIcon": PepperHotIcon,
  "PepperIcon": PepperIcon,
  "PerbyteIcon": PerbyteIcon,
  "PercentIcon": PercentIcon,
  "PeriodIcon": PeriodIcon,
  "PeriscopeIcon": PeriscopeIcon,
  "PersonArmsRaisedIcon": PersonArmsRaisedIcon,
};
