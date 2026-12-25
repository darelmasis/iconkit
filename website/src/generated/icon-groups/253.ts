import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GridRound2MinusIcon } from "iconkit/icons/GridRound2MinusIcon";
import { GridRound2PlusIcon } from "iconkit/icons/GridRound2PlusIcon";
import { GridRound4Icon } from "iconkit/icons/GridRound4Icon";
import { GridRound5Icon } from "iconkit/icons/GridRound5Icon";
import { GridRoundIcon } from "iconkit/icons/GridRoundIcon";
import { GridVerticalIcon } from "iconkit/icons/GridVerticalIcon";
import { GrillFireIcon } from "iconkit/icons/GrillFireIcon";
import { GrillHotIcon } from "iconkit/icons/GrillHotIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GridRound2MinusIcon": GridRound2MinusIcon,
  "GridRound2PlusIcon": GridRound2PlusIcon,
  "GridRound4Icon": GridRound4Icon,
  "GridRound5Icon": GridRound5Icon,
  "GridRoundIcon": GridRoundIcon,
  "GridVerticalIcon": GridVerticalIcon,
  "GrillFireIcon": GrillFireIcon,
  "GrillHotIcon": GrillHotIcon,
};
