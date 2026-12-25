import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TablePivotIconLight as TablePivotIconLightClassic, TablePivotIconRegular as TablePivotIconRegularClassic, TablePivotIconSolid as TablePivotIconSolidClassic, TablePivotIconThin as TablePivotIconThinClassic } from "../static/classic/t.js";
import { TablePivotIconDefault as TablePivotIconDefaultDuotone, TablePivotIconLight as TablePivotIconLightDuotone, TablePivotIconRegular as TablePivotIconRegularDuotone, TablePivotIconThin as TablePivotIconThinDuotone } from "../static/duotone/t.js";
import { TablePivotIconLight as TablePivotIconLightSharp, TablePivotIconRegular as TablePivotIconRegularSharp, TablePivotIconSolid as TablePivotIconSolidSharp, TablePivotIconThin as TablePivotIconThinSharp } from "../static/sharp/t.js";
import { TablePivotIconLight as TablePivotIconLightSharpDuotone, TablePivotIconRegular as TablePivotIconRegularSharpDuotone, TablePivotIconSolid as TablePivotIconSolidSharpDuotone, TablePivotIconThin as TablePivotIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TablePivotIconLightClassic,
    "regular": TablePivotIconRegularClassic,
    "solid": TablePivotIconSolidClassic,
    "thin": TablePivotIconThinClassic,
  },
  "duotone": {
    "default": TablePivotIconDefaultDuotone,
    "light": TablePivotIconLightDuotone,
    "regular": TablePivotIconRegularDuotone,
    "thin": TablePivotIconThinDuotone,
  },
  "sharp": {
    "light": TablePivotIconLightSharp,
    "regular": TablePivotIconRegularSharp,
    "solid": TablePivotIconSolidSharp,
    "thin": TablePivotIconThinSharp,
  },
  "sharp-duotone": {
    "light": TablePivotIconLightSharpDuotone,
    "regular": TablePivotIconRegularSharpDuotone,
    "solid": TablePivotIconSolidSharpDuotone,
    "thin": TablePivotIconThinSharpDuotone,
  },
};

export const TablePivotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
