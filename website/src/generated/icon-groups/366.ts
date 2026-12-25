import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PersonArrowDownToLineIcon } from "iconkit/icons/PersonArrowDownToLineIcon";
import { PersonArrowUpFromLineIcon } from "iconkit/icons/PersonArrowUpFromLineIcon";
import { PersonBasketballIcon } from "iconkit/icons/PersonBasketballIcon";
import { PersonBoothIcon } from "iconkit/icons/PersonBoothIcon";
import { PersonBreastfeedingIcon } from "iconkit/icons/PersonBreastfeedingIcon";
import { PersonBurstIcon } from "iconkit/icons/PersonBurstIcon";
import { PersonCaneIcon } from "iconkit/icons/PersonCaneIcon";
import { PersonCarryEmptyIcon } from "iconkit/icons/PersonCarryEmptyIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PersonArrowDownToLineIcon": PersonArrowDownToLineIcon,
  "PersonArrowUpFromLineIcon": PersonArrowUpFromLineIcon,
  "PersonBasketballIcon": PersonBasketballIcon,
  "PersonBoothIcon": PersonBoothIcon,
  "PersonBreastfeedingIcon": PersonBreastfeedingIcon,
  "PersonBurstIcon": PersonBurstIcon,
  "PersonCaneIcon": PersonCaneIcon,
  "PersonCarryEmptyIcon": PersonCarryEmptyIcon,
};
