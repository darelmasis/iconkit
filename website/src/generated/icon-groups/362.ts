import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PenNibIcon } from "iconkit/icons/PenNibIcon";
import { PenNibSlashIcon } from "iconkit/icons/PenNibSlashIcon";
import { PenPaintbrushIcon } from "iconkit/icons/PenPaintbrushIcon";
import { PenRulerIcon } from "iconkit/icons/PenRulerIcon";
import { PenSlashIcon } from "iconkit/icons/PenSlashIcon";
import { PenSquareIcon } from "iconkit/icons/PenSquareIcon";
import { PenSwirlIcon } from "iconkit/icons/PenSwirlIcon";
import { PencilIcon } from "iconkit/icons/PencilIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PenNibIcon": PenNibIcon,
  "PenNibSlashIcon": PenNibSlashIcon,
  "PenPaintbrushIcon": PenPaintbrushIcon,
  "PenRulerIcon": PenRulerIcon,
  "PenSlashIcon": PenSlashIcon,
  "PenSquareIcon": PenSquareIcon,
  "PenSwirlIcon": PenSwirlIcon,
  "PencilIcon": PencilIcon,
};
