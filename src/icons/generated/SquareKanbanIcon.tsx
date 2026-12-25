import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareKanbanIconLight as SquareKanbanIconLightClassic, SquareKanbanIconRegular as SquareKanbanIconRegularClassic, SquareKanbanIconSolid as SquareKanbanIconSolidClassic, SquareKanbanIconThin as SquareKanbanIconThinClassic } from "../static/classic/s.js";
import { SquareKanbanIconDefault as SquareKanbanIconDefaultDuotone, SquareKanbanIconLight as SquareKanbanIconLightDuotone, SquareKanbanIconRegular as SquareKanbanIconRegularDuotone, SquareKanbanIconThin as SquareKanbanIconThinDuotone } from "../static/duotone/s.js";
import { SquareKanbanIconLight as SquareKanbanIconLightSharp, SquareKanbanIconRegular as SquareKanbanIconRegularSharp, SquareKanbanIconSolid as SquareKanbanIconSolidSharp, SquareKanbanIconThin as SquareKanbanIconThinSharp } from "../static/sharp/s.js";
import { SquareKanbanIconLight as SquareKanbanIconLightSharpDuotone, SquareKanbanIconRegular as SquareKanbanIconRegularSharpDuotone, SquareKanbanIconSolid as SquareKanbanIconSolidSharpDuotone, SquareKanbanIconThin as SquareKanbanIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareKanbanIconLightClassic,
    "regular": SquareKanbanIconRegularClassic,
    "solid": SquareKanbanIconSolidClassic,
    "thin": SquareKanbanIconThinClassic,
  },
  "duotone": {
    "default": SquareKanbanIconDefaultDuotone,
    "light": SquareKanbanIconLightDuotone,
    "regular": SquareKanbanIconRegularDuotone,
    "thin": SquareKanbanIconThinDuotone,
  },
  "sharp": {
    "light": SquareKanbanIconLightSharp,
    "regular": SquareKanbanIconRegularSharp,
    "solid": SquareKanbanIconSolidSharp,
    "thin": SquareKanbanIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareKanbanIconLightSharpDuotone,
    "regular": SquareKanbanIconRegularSharpDuotone,
    "solid": SquareKanbanIconSolidSharpDuotone,
    "thin": SquareKanbanIconThinSharpDuotone,
  },
};

export const SquareKanbanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
