import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HexagonMinusIcon } from "iconkit/icons/HexagonMinusIcon";
import { HexagonNodesBoltIcon } from "iconkit/icons/HexagonNodesBoltIcon";
import { HexagonNodesIcon } from "iconkit/icons/HexagonNodesIcon";
import { HexagonPlusIcon } from "iconkit/icons/HexagonPlusIcon";
import { HexagonVerticalNftIcon } from "iconkit/icons/HexagonVerticalNftIcon";
import { HexagonXmarkIcon } from "iconkit/icons/HexagonXmarkIcon";
import { HighDefinitionIcon } from "iconkit/icons/HighDefinitionIcon";
import { HighlighterIcon } from "iconkit/icons/HighlighterIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HexagonMinusIcon": HexagonMinusIcon,
  "HexagonNodesBoltIcon": HexagonNodesBoltIcon,
  "HexagonNodesIcon": HexagonNodesIcon,
  "HexagonPlusIcon": HexagonPlusIcon,
  "HexagonVerticalNftIcon": HexagonVerticalNftIcon,
  "HexagonXmarkIcon": HexagonXmarkIcon,
  "HighDefinitionIcon": HighDefinitionIcon,
  "HighlighterIcon": HighlighterIcon,
};
