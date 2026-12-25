import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PaintBrushAltIcon } from "iconkit/icons/PaintBrushAltIcon";
import { PaintBrushIcon } from "iconkit/icons/PaintBrushIcon";
import { PaintRollerIcon } from "iconkit/icons/PaintRollerIcon";
import { PaintbrushFineSlashIcon } from "iconkit/icons/PaintbrushFineSlashIcon";
import { PaintbrushPencilIcon } from "iconkit/icons/PaintbrushPencilIcon";
import { PaintbrushSlashIcon } from "iconkit/icons/PaintbrushSlashIcon";
import { PaletteBoxesIcon } from "iconkit/icons/PaletteBoxesIcon";
import { PaletteIcon } from "iconkit/icons/PaletteIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PaintBrushAltIcon": PaintBrushAltIcon,
  "PaintBrushIcon": PaintBrushIcon,
  "PaintRollerIcon": PaintRollerIcon,
  "PaintbrushFineSlashIcon": PaintbrushFineSlashIcon,
  "PaintbrushPencilIcon": PaintbrushPencilIcon,
  "PaintbrushSlashIcon": PaintbrushSlashIcon,
  "PaletteBoxesIcon": PaletteBoxesIcon,
  "PaletteIcon": PaletteIcon,
};
