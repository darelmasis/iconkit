import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DiagramCellsIcon } from "iconkit/icons/DiagramCellsIcon";
import { DiagramLeanCanvasIcon } from "iconkit/icons/DiagramLeanCanvasIcon";
import { DiagramNestedIcon } from "iconkit/icons/DiagramNestedIcon";
import { DiagramNextIcon } from "iconkit/icons/DiagramNextIcon";
import { DiagramPredecessorIcon } from "iconkit/icons/DiagramPredecessorIcon";
import { DiagramPreviousIcon } from "iconkit/icons/DiagramPreviousIcon";
import { DiagramProjectIcon } from "iconkit/icons/DiagramProjectIcon";
import { DiagramSankeyIcon } from "iconkit/icons/DiagramSankeyIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DiagramCellsIcon": DiagramCellsIcon,
  "DiagramLeanCanvasIcon": DiagramLeanCanvasIcon,
  "DiagramNestedIcon": DiagramNestedIcon,
  "DiagramNextIcon": DiagramNextIcon,
  "DiagramPredecessorIcon": DiagramPredecessorIcon,
  "DiagramPreviousIcon": DiagramPreviousIcon,
  "DiagramProjectIcon": DiagramProjectIcon,
  "DiagramSankeyIcon": DiagramSankeyIcon,
};
