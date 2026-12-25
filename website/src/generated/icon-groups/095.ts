import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CartCirclePlusIcon } from "iconkit/icons/CartCirclePlusIcon";
import { CartCircleXmarkIcon } from "iconkit/icons/CartCircleXmarkIcon";
import { CartFlatbedBoxesIcon } from "iconkit/icons/CartFlatbedBoxesIcon";
import { CartFlatbedEmptyIcon } from "iconkit/icons/CartFlatbedEmptyIcon";
import { CartFlatbedIcon } from "iconkit/icons/CartFlatbedIcon";
import { CartFlatbedSuitcaseIcon } from "iconkit/icons/CartFlatbedSuitcaseIcon";
import { CartMinusIcon } from "iconkit/icons/CartMinusIcon";
import { CartPlusIcon } from "iconkit/icons/CartPlusIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CartCirclePlusIcon": CartCirclePlusIcon,
  "CartCircleXmarkIcon": CartCircleXmarkIcon,
  "CartFlatbedBoxesIcon": CartFlatbedBoxesIcon,
  "CartFlatbedEmptyIcon": CartFlatbedEmptyIcon,
  "CartFlatbedIcon": CartFlatbedIcon,
  "CartFlatbedSuitcaseIcon": CartFlatbedSuitcaseIcon,
  "CartMinusIcon": CartMinusIcon,
  "CartPlusIcon": CartPlusIcon,
};
