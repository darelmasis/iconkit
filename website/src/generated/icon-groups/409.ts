import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { RulerIcon } from "iconkit/icons/RulerIcon";
import { RulerTriangleIcon } from "iconkit/icons/RulerTriangleIcon";
import { RulerVerticalIcon } from "iconkit/icons/RulerVerticalIcon";
import { RupeeIcon } from "iconkit/icons/RupeeIcon";
import { RupiahSignIcon } from "iconkit/icons/RupiahSignIcon";
import { RustIcon } from "iconkit/icons/RustIcon";
import { RvIcon } from "iconkit/icons/RvIcon";
import { SIcon } from "iconkit/icons/SIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "RulerIcon": RulerIcon,
  "RulerTriangleIcon": RulerTriangleIcon,
  "RulerVerticalIcon": RulerVerticalIcon,
  "RupeeIcon": RupeeIcon,
  "RupiahSignIcon": RupiahSignIcon,
  "RustIcon": RustIcon,
  "RvIcon": RvIcon,
  "SIcon": SIcon,
};
