import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableCellsIconLight as TableCellsIconLightClassic, TableCellsIconRegular as TableCellsIconRegularClassic, TableCellsIconSolid as TableCellsIconSolidClassic, TableCellsIconThin as TableCellsIconThinClassic } from "../static/classic/t.js";
import { TableCellsIconDefault as TableCellsIconDefaultDuotone, TableCellsIconLight as TableCellsIconLightDuotone, TableCellsIconRegular as TableCellsIconRegularDuotone, TableCellsIconThin as TableCellsIconThinDuotone } from "../static/duotone/t.js";
import { TableCellsIconLight as TableCellsIconLightSharp, TableCellsIconRegular as TableCellsIconRegularSharp, TableCellsIconSolid as TableCellsIconSolidSharp, TableCellsIconThin as TableCellsIconThinSharp } from "../static/sharp/t.js";
import { TableCellsIconLight as TableCellsIconLightSharpDuotone, TableCellsIconRegular as TableCellsIconRegularSharpDuotone, TableCellsIconSolid as TableCellsIconSolidSharpDuotone, TableCellsIconThin as TableCellsIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableCellsIconLightClassic,
    "regular": TableCellsIconRegularClassic,
    "solid": TableCellsIconSolidClassic,
    "thin": TableCellsIconThinClassic,
  },
  "duotone": {
    "default": TableCellsIconDefaultDuotone,
    "light": TableCellsIconLightDuotone,
    "regular": TableCellsIconRegularDuotone,
    "thin": TableCellsIconThinDuotone,
  },
  "sharp": {
    "light": TableCellsIconLightSharp,
    "regular": TableCellsIconRegularSharp,
    "solid": TableCellsIconSolidSharp,
    "thin": TableCellsIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableCellsIconLightSharpDuotone,
    "regular": TableCellsIconRegularSharpDuotone,
    "solid": TableCellsIconSolidSharpDuotone,
    "thin": TableCellsIconThinSharpDuotone,
  },
};

export const TableCellsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
