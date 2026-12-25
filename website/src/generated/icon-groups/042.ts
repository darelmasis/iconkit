import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BarProgressEmptyIcon } from "iconkit/icons/BarProgressEmptyIcon";
import { BarProgressFullIcon } from "iconkit/icons/BarProgressFullIcon";
import { BarProgressHalfIcon } from "iconkit/icons/BarProgressHalfIcon";
import { BarProgressIcon } from "iconkit/icons/BarProgressIcon";
import { BarProgressQuarterIcon } from "iconkit/icons/BarProgressQuarterIcon";
import { BarProgressThreeQuartersIcon } from "iconkit/icons/BarProgressThreeQuartersIcon";
import { BarcodeAltIcon } from "iconkit/icons/BarcodeAltIcon";
import { BarcodeIcon } from "iconkit/icons/BarcodeIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BarProgressEmptyIcon": BarProgressEmptyIcon,
  "BarProgressFullIcon": BarProgressFullIcon,
  "BarProgressHalfIcon": BarProgressHalfIcon,
  "BarProgressIcon": BarProgressIcon,
  "BarProgressQuarterIcon": BarProgressQuarterIcon,
  "BarProgressThreeQuartersIcon": BarProgressThreeQuartersIcon,
  "BarcodeAltIcon": BarcodeAltIcon,
  "BarcodeIcon": BarcodeIcon,
};
