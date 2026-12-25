import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ChevronSquareLeftIcon } from "iconkit/icons/ChevronSquareLeftIcon";
import { ChevronSquareRightIcon } from "iconkit/icons/ChevronSquareRightIcon";
import { ChevronSquareUpIcon } from "iconkit/icons/ChevronSquareUpIcon";
import { ChevronUpIcon } from "iconkit/icons/ChevronUpIcon";
import { ChfSignIcon } from "iconkit/icons/ChfSignIcon";
import { ChildCombatantIcon } from "iconkit/icons/ChildCombatantIcon";
import { ChildDressIcon } from "iconkit/icons/ChildDressIcon";
import { ChildIcon } from "iconkit/icons/ChildIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ChevronSquareLeftIcon": ChevronSquareLeftIcon,
  "ChevronSquareRightIcon": ChevronSquareRightIcon,
  "ChevronSquareUpIcon": ChevronSquareUpIcon,
  "ChevronUpIcon": ChevronUpIcon,
  "ChfSignIcon": ChfSignIcon,
  "ChildCombatantIcon": ChildCombatantIcon,
  "ChildDressIcon": ChildDressIcon,
  "ChildIcon": ChildIcon,
};
