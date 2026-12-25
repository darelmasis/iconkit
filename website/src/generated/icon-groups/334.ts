import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MobileSlashIcon } from "iconkit/icons/MobileSlashIcon";
import { MobileVibrateIcon } from "iconkit/icons/MobileVibrateIcon";
import { MobileVibrateSlashIcon } from "iconkit/icons/MobileVibrateSlashIcon";
import { ModxIcon } from "iconkit/icons/ModxIcon";
import { MoneroIcon } from "iconkit/icons/MoneroIcon";
import { MoneyBill1Icon } from "iconkit/icons/MoneyBill1Icon";
import { MoneyBill1WaveIcon } from "iconkit/icons/MoneyBill1WaveIcon";
import { MoneyBillIcon } from "iconkit/icons/MoneyBillIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MobileSlashIcon": MobileSlashIcon,
  "MobileVibrateIcon": MobileVibrateIcon,
  "MobileVibrateSlashIcon": MobileVibrateSlashIcon,
  "ModxIcon": ModxIcon,
  "MoneroIcon": MoneroIcon,
  "MoneyBill1Icon": MoneyBill1Icon,
  "MoneyBill1WaveIcon": MoneyBill1WaveIcon,
  "MoneyBillIcon": MoneyBillIcon,
};
