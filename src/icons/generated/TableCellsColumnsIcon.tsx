import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableCellsColumnsIconLight as TableCellsColumnsIconLightClassic, TableCellsColumnsIconRegular as TableCellsColumnsIconRegularClassic, TableCellsColumnsIconSolid as TableCellsColumnsIconSolidClassic, TableCellsColumnsIconThin as TableCellsColumnsIconThinClassic } from "../static/classic/t.js";
import { TableCellsColumnsIconDefault as TableCellsColumnsIconDefaultDuotone, TableCellsColumnsIconLight as TableCellsColumnsIconLightDuotone, TableCellsColumnsIconRegular as TableCellsColumnsIconRegularDuotone, TableCellsColumnsIconThin as TableCellsColumnsIconThinDuotone } from "../static/duotone/t.js";
import { TableCellsColumnsIconLight as TableCellsColumnsIconLightSharp, TableCellsColumnsIconRegular as TableCellsColumnsIconRegularSharp, TableCellsColumnsIconSolid as TableCellsColumnsIconSolidSharp, TableCellsColumnsIconThin as TableCellsColumnsIconThinSharp } from "../static/sharp/t.js";
import { TableCellsColumnsIconLight as TableCellsColumnsIconLightSharpDuotone, TableCellsColumnsIconRegular as TableCellsColumnsIconRegularSharpDuotone, TableCellsColumnsIconSolid as TableCellsColumnsIconSolidSharpDuotone, TableCellsColumnsIconThin as TableCellsColumnsIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableCellsColumnsIconLightClassic,
    "regular": TableCellsColumnsIconRegularClassic,
    "solid": TableCellsColumnsIconSolidClassic,
    "thin": TableCellsColumnsIconThinClassic,
  },
  "duotone": {
    "default": TableCellsColumnsIconDefaultDuotone,
    "light": TableCellsColumnsIconLightDuotone,
    "regular": TableCellsColumnsIconRegularDuotone,
    "thin": TableCellsColumnsIconThinDuotone,
  },
  "sharp": {
    "light": TableCellsColumnsIconLightSharp,
    "regular": TableCellsColumnsIconRegularSharp,
    "solid": TableCellsColumnsIconSolidSharp,
    "thin": TableCellsColumnsIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableCellsColumnsIconLightSharpDuotone,
    "regular": TableCellsColumnsIconRegularSharpDuotone,
    "solid": TableCellsColumnsIconSolidSharpDuotone,
    "thin": TableCellsColumnsIconThinSharpDuotone,
  },
};

export const TableCellsColumnsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
