import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { Grid2MinusIcon } from "iconkit/icons/Grid2MinusIcon";
import { Grid2PlusIcon } from "iconkit/icons/Grid2PlusIcon";
import { Grid4Icon } from "iconkit/icons/Grid4Icon";
import { Grid5Icon } from "iconkit/icons/Grid5Icon";
import { GridDividersIcon } from "iconkit/icons/GridDividersIcon";
import { GridHorizontalIcon } from "iconkit/icons/GridHorizontalIcon";
import { GridIcon } from "iconkit/icons/GridIcon";
import { GridRound2Icon } from "iconkit/icons/GridRound2Icon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "Grid2MinusIcon": Grid2MinusIcon,
  "Grid2PlusIcon": Grid2PlusIcon,
  "Grid4Icon": Grid4Icon,
  "Grid5Icon": Grid5Icon,
  "GridDividersIcon": GridDividersIcon,
  "GridHorizontalIcon": GridHorizontalIcon,
  "GridIcon": GridIcon,
  "GridRound2Icon": GridRound2Icon,
};
