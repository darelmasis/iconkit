import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DownUpIcon } from "iconkit/icons/DownUpIcon";
import { DownloadIcon } from "iconkit/icons/DownloadIcon";
import { Draft2digitalIcon } from "iconkit/icons/Draft2digitalIcon";
import { DragonIcon } from "iconkit/icons/DragonIcon";
import { DrawCircleIcon } from "iconkit/icons/DrawCircleIcon";
import { DrawPolygonIcon } from "iconkit/icons/DrawPolygonIcon";
import { DrawSquareIcon } from "iconkit/icons/DrawSquareIcon";
import { DreidelIcon } from "iconkit/icons/DreidelIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DownUpIcon": DownUpIcon,
  "DownloadIcon": DownloadIcon,
  "Draft2digitalIcon": Draft2digitalIcon,
  "DragonIcon": DragonIcon,
  "DrawCircleIcon": DrawCircleIcon,
  "DrawPolygonIcon": DrawPolygonIcon,
  "DrawSquareIcon": DrawSquareIcon,
  "DreidelIcon": DreidelIcon,
};
