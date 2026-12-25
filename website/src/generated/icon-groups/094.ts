import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CarrotIcon } from "iconkit/icons/CarrotIcon";
import { CarsIcon } from "iconkit/icons/CarsIcon";
import { CartArrowDownIcon } from "iconkit/icons/CartArrowDownIcon";
import { CartArrowUpIcon } from "iconkit/icons/CartArrowUpIcon";
import { CartCircleArrowDownIcon } from "iconkit/icons/CartCircleArrowDownIcon";
import { CartCircleArrowUpIcon } from "iconkit/icons/CartCircleArrowUpIcon";
import { CartCircleCheckIcon } from "iconkit/icons/CartCircleCheckIcon";
import { CartCircleExclamationIcon } from "iconkit/icons/CartCircleExclamationIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CarrotIcon": CarrotIcon,
  "CarsIcon": CarsIcon,
  "CartArrowDownIcon": CartArrowDownIcon,
  "CartArrowUpIcon": CartArrowUpIcon,
  "CartCircleArrowDownIcon": CartCircleArrowDownIcon,
  "CartCircleArrowUpIcon": CartCircleArrowUpIcon,
  "CartCircleCheckIcon": CartCircleCheckIcon,
  "CartCircleExclamationIcon": CartCircleExclamationIcon,
};
