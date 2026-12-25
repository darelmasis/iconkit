import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableCellsRowsIconLight as TableCellsRowsIconLightClassic, TableCellsRowsIconRegular as TableCellsRowsIconRegularClassic, TableCellsRowsIconSolid as TableCellsRowsIconSolidClassic, TableCellsRowsIconThin as TableCellsRowsIconThinClassic } from "../static/classic/t.js";
import { TableCellsRowsIconDefault as TableCellsRowsIconDefaultDuotone, TableCellsRowsIconLight as TableCellsRowsIconLightDuotone, TableCellsRowsIconRegular as TableCellsRowsIconRegularDuotone, TableCellsRowsIconThin as TableCellsRowsIconThinDuotone } from "../static/duotone/t.js";
import { TableCellsRowsIconLight as TableCellsRowsIconLightSharp, TableCellsRowsIconRegular as TableCellsRowsIconRegularSharp, TableCellsRowsIconSolid as TableCellsRowsIconSolidSharp, TableCellsRowsIconThin as TableCellsRowsIconThinSharp } from "../static/sharp/t.js";
import { TableCellsRowsIconLight as TableCellsRowsIconLightSharpDuotone, TableCellsRowsIconRegular as TableCellsRowsIconRegularSharpDuotone, TableCellsRowsIconSolid as TableCellsRowsIconSolidSharpDuotone, TableCellsRowsIconThin as TableCellsRowsIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableCellsRowsIconLightClassic,
    "regular": TableCellsRowsIconRegularClassic,
    "solid": TableCellsRowsIconSolidClassic,
    "thin": TableCellsRowsIconThinClassic,
  },
  "duotone": {
    "default": TableCellsRowsIconDefaultDuotone,
    "light": TableCellsRowsIconLightDuotone,
    "regular": TableCellsRowsIconRegularDuotone,
    "thin": TableCellsRowsIconThinDuotone,
  },
  "sharp": {
    "light": TableCellsRowsIconLightSharp,
    "regular": TableCellsRowsIconRegularSharp,
    "solid": TableCellsRowsIconSolidSharp,
    "thin": TableCellsRowsIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableCellsRowsIconLightSharpDuotone,
    "regular": TableCellsRowsIconRegularSharpDuotone,
    "solid": TableCellsRowsIconSolidSharpDuotone,
    "thin": TableCellsRowsIconThinSharpDuotone,
  },
};

export const TableCellsRowsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
