import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CartShoppingFastIcon } from "iconkit/icons/CartShoppingFastIcon";
import { CartShoppingIcon } from "iconkit/icons/CartShoppingIcon";
import { CartXmarkIcon } from "iconkit/icons/CartXmarkIcon";
import { CashAppIcon } from "iconkit/icons/CashAppIcon";
import { CashRegisterIcon } from "iconkit/icons/CashRegisterIcon";
import { CassetteTapeIcon } from "iconkit/icons/CassetteTapeIcon";
import { CassetteVhsIcon } from "iconkit/icons/CassetteVhsIcon";
import { CastleIcon } from "iconkit/icons/CastleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CartShoppingFastIcon": CartShoppingFastIcon,
  "CartShoppingIcon": CartShoppingIcon,
  "CartXmarkIcon": CartXmarkIcon,
  "CashAppIcon": CashAppIcon,
  "CashRegisterIcon": CashRegisterIcon,
  "CassetteTapeIcon": CassetteTapeIcon,
  "CassetteVhsIcon": CassetteVhsIcon,
  "CastleIcon": CastleIcon,
};
