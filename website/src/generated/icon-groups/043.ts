import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BarcodeReadIcon } from "iconkit/icons/BarcodeReadIcon";
import { BarcodeScanIcon } from "iconkit/icons/BarcodeScanIcon";
import { BarnIcon } from "iconkit/icons/BarnIcon";
import { BarnSiloIcon } from "iconkit/icons/BarnSiloIcon";
import { BarsFilterIcon } from "iconkit/icons/BarsFilterIcon";
import { BarsIcon } from "iconkit/icons/BarsIcon";
import { BarsProgressIcon } from "iconkit/icons/BarsProgressIcon";
import { BarsSortIcon } from "iconkit/icons/BarsSortIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BarcodeReadIcon": BarcodeReadIcon,
  "BarcodeScanIcon": BarcodeScanIcon,
  "BarnIcon": BarnIcon,
  "BarnSiloIcon": BarnSiloIcon,
  "BarsFilterIcon": BarsFilterIcon,
  "BarsIcon": BarsIcon,
  "BarsProgressIcon": BarsProgressIcon,
  "BarsSortIcon": BarsSortIcon,
};
