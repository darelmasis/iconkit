import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SquareRIcon } from "iconkit/icons/SquareRIcon";
import { SquareRenminbiIcon } from "iconkit/icons/SquareRenminbiIcon";
import { SquareRingIcon } from "iconkit/icons/SquareRingIcon";
import { SquareRootAltIcon } from "iconkit/icons/SquareRootAltIcon";
import { SquareRootIcon } from "iconkit/icons/SquareRootIcon";
import { SquareRubleIcon } from "iconkit/icons/SquareRubleIcon";
import { SquareRupeeIcon } from "iconkit/icons/SquareRupeeIcon";
import { SquareRupiahIcon } from "iconkit/icons/SquareRupiahIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SquareRIcon": SquareRIcon,
  "SquareRenminbiIcon": SquareRenminbiIcon,
  "SquareRingIcon": SquareRingIcon,
  "SquareRootAltIcon": SquareRootAltIcon,
  "SquareRootIcon": SquareRootIcon,
  "SquareRubleIcon": SquareRubleIcon,
  "SquareRupeeIcon": SquareRupeeIcon,
  "SquareRupiahIcon": SquareRupiahIcon,
};
