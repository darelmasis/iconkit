import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableRowsAddBelowIconLight as TableRowsAddBelowIconLightClassic, TableRowsAddBelowIconRegular as TableRowsAddBelowIconRegularClassic, TableRowsAddBelowIconSolid as TableRowsAddBelowIconSolidClassic, TableRowsAddBelowIconThin as TableRowsAddBelowIconThinClassic } from "../static/classic/t.js";
import { TableRowsAddBelowIconDefault as TableRowsAddBelowIconDefaultDuotone, TableRowsAddBelowIconLight as TableRowsAddBelowIconLightDuotone, TableRowsAddBelowIconRegular as TableRowsAddBelowIconRegularDuotone, TableRowsAddBelowIconThin as TableRowsAddBelowIconThinDuotone } from "../static/duotone/t.js";
import { TableRowsAddBelowIconLight as TableRowsAddBelowIconLightSharp, TableRowsAddBelowIconRegular as TableRowsAddBelowIconRegularSharp, TableRowsAddBelowIconSolid as TableRowsAddBelowIconSolidSharp, TableRowsAddBelowIconThin as TableRowsAddBelowIconThinSharp } from "../static/sharp/t.js";
import { TableRowsAddBelowIconLight as TableRowsAddBelowIconLightSharpDuotone, TableRowsAddBelowIconRegular as TableRowsAddBelowIconRegularSharpDuotone, TableRowsAddBelowIconSolid as TableRowsAddBelowIconSolidSharpDuotone, TableRowsAddBelowIconThin as TableRowsAddBelowIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableRowsAddBelowIconLightClassic,
    "regular": TableRowsAddBelowIconRegularClassic,
    "solid": TableRowsAddBelowIconSolidClassic,
    "thin": TableRowsAddBelowIconThinClassic,
  },
  "duotone": {
    "default": TableRowsAddBelowIconDefaultDuotone,
    "light": TableRowsAddBelowIconLightDuotone,
    "regular": TableRowsAddBelowIconRegularDuotone,
    "thin": TableRowsAddBelowIconThinDuotone,
  },
  "sharp": {
    "light": TableRowsAddBelowIconLightSharp,
    "regular": TableRowsAddBelowIconRegularSharp,
    "solid": TableRowsAddBelowIconSolidSharp,
    "thin": TableRowsAddBelowIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableRowsAddBelowIconLightSharpDuotone,
    "regular": TableRowsAddBelowIconRegularSharpDuotone,
    "solid": TableRowsAddBelowIconSolidSharpDuotone,
    "thin": TableRowsAddBelowIconThinSharpDuotone,
  },
};

export const TableRowsAddBelowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
