import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MoneyBillSimpleIcon } from "iconkit/icons/MoneyBillSimpleIcon";
import { MoneyBillSimpleWaveIcon } from "iconkit/icons/MoneyBillSimpleWaveIcon";
import { MoneyBillTransferIcon } from "iconkit/icons/MoneyBillTransferIcon";
import { MoneyBillTrendUpIcon } from "iconkit/icons/MoneyBillTrendUpIcon";
import { MoneyBillWaveIcon } from "iconkit/icons/MoneyBillWaveIcon";
import { MoneyBillWheatIcon } from "iconkit/icons/MoneyBillWheatIcon";
import { MoneyBillsAltIcon } from "iconkit/icons/MoneyBillsAltIcon";
import { MoneyBillsIcon } from "iconkit/icons/MoneyBillsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MoneyBillSimpleIcon": MoneyBillSimpleIcon,
  "MoneyBillSimpleWaveIcon": MoneyBillSimpleWaveIcon,
  "MoneyBillTransferIcon": MoneyBillTransferIcon,
  "MoneyBillTrendUpIcon": MoneyBillTrendUpIcon,
  "MoneyBillWaveIcon": MoneyBillWaveIcon,
  "MoneyBillWheatIcon": MoneyBillWheatIcon,
  "MoneyBillsAltIcon": MoneyBillsAltIcon,
  "MoneyBillsIcon": MoneyBillsIcon,
};
