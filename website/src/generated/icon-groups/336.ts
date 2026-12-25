import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MoneyCheckAltIcon } from "iconkit/icons/MoneyCheckAltIcon";
import { MoneyCheckDollarPenIcon } from "iconkit/icons/MoneyCheckDollarPenIcon";
import { MoneyCheckEditIcon } from "iconkit/icons/MoneyCheckEditIcon";
import { MoneyCheckIcon } from "iconkit/icons/MoneyCheckIcon";
import { MoneyFromBracketIcon } from "iconkit/icons/MoneyFromBracketIcon";
import { MoneySimpleFromBracketIcon } from "iconkit/icons/MoneySimpleFromBracketIcon";
import { MonitorHeartRateIcon } from "iconkit/icons/MonitorHeartRateIcon";
import { MonkeyIcon } from "iconkit/icons/MonkeyIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MoneyCheckAltIcon": MoneyCheckAltIcon,
  "MoneyCheckDollarPenIcon": MoneyCheckDollarPenIcon,
  "MoneyCheckEditIcon": MoneyCheckEditIcon,
  "MoneyCheckIcon": MoneyCheckIcon,
  "MoneyFromBracketIcon": MoneyFromBracketIcon,
  "MoneySimpleFromBracketIcon": MoneySimpleFromBracketIcon,
  "MonitorHeartRateIcon": MonitorHeartRateIcon,
  "MonkeyIcon": MonkeyIcon,
};
