import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SquareDeskproIcon } from "iconkit/icons/SquareDeskproIcon";
import { SquareDivideIcon } from "iconkit/icons/SquareDivideIcon";
import { SquareDongIcon } from "iconkit/icons/SquareDongIcon";
import { SquareDownLeftIcon } from "iconkit/icons/SquareDownLeftIcon";
import { SquareDownRightIcon } from "iconkit/icons/SquareDownRightIcon";
import { SquareEIcon } from "iconkit/icons/SquareEIcon";
import { SquareEllipsisIcon } from "iconkit/icons/SquareEllipsisIcon";
import { SquareEllipsisVerticalIcon } from "iconkit/icons/SquareEllipsisVerticalIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SquareDeskproIcon": SquareDeskproIcon,
  "SquareDivideIcon": SquareDivideIcon,
  "SquareDongIcon": SquareDongIcon,
  "SquareDownLeftIcon": SquareDownLeftIcon,
  "SquareDownRightIcon": SquareDownRightIcon,
  "SquareEIcon": SquareEIcon,
  "SquareEllipsisIcon": SquareEllipsisIcon,
  "SquareEllipsisVerticalIcon": SquareEllipsisVerticalIcon,
};
