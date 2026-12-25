import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiagramCellsIconLight as DiagramCellsIconLightClassic, DiagramCellsIconRegular as DiagramCellsIconRegularClassic, DiagramCellsIconSolid as DiagramCellsIconSolidClassic, DiagramCellsIconThin as DiagramCellsIconThinClassic } from "../static/classic/d.js";
import { DiagramCellsIconDefault as DiagramCellsIconDefaultDuotone, DiagramCellsIconLight as DiagramCellsIconLightDuotone, DiagramCellsIconRegular as DiagramCellsIconRegularDuotone, DiagramCellsIconThin as DiagramCellsIconThinDuotone } from "../static/duotone/d.js";
import { DiagramCellsIconLight as DiagramCellsIconLightSharp, DiagramCellsIconRegular as DiagramCellsIconRegularSharp, DiagramCellsIconSolid as DiagramCellsIconSolidSharp, DiagramCellsIconThin as DiagramCellsIconThinSharp } from "../static/sharp/d.js";
import { DiagramCellsIconLight as DiagramCellsIconLightSharpDuotone, DiagramCellsIconRegular as DiagramCellsIconRegularSharpDuotone, DiagramCellsIconSolid as DiagramCellsIconSolidSharpDuotone, DiagramCellsIconThin as DiagramCellsIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiagramCellsIconLightClassic,
    "regular": DiagramCellsIconRegularClassic,
    "solid": DiagramCellsIconSolidClassic,
    "thin": DiagramCellsIconThinClassic,
  },
  "duotone": {
    "default": DiagramCellsIconDefaultDuotone,
    "light": DiagramCellsIconLightDuotone,
    "regular": DiagramCellsIconRegularDuotone,
    "thin": DiagramCellsIconThinDuotone,
  },
  "sharp": {
    "light": DiagramCellsIconLightSharp,
    "regular": DiagramCellsIconRegularSharp,
    "solid": DiagramCellsIconSolidSharp,
    "thin": DiagramCellsIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiagramCellsIconLightSharpDuotone,
    "regular": DiagramCellsIconRegularSharpDuotone,
    "solid": DiagramCellsIconSolidSharpDuotone,
    "thin": DiagramCellsIconThinSharpDuotone,
  },
};

export const DiagramCellsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
