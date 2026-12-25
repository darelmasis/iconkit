import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableCellsLargeIconLight as TableCellsLargeIconLightClassic, TableCellsLargeIconRegular as TableCellsLargeIconRegularClassic, TableCellsLargeIconSolid as TableCellsLargeIconSolidClassic, TableCellsLargeIconThin as TableCellsLargeIconThinClassic } from "../static/classic/t.js";
import { TableCellsLargeIconDefault as TableCellsLargeIconDefaultDuotone, TableCellsLargeIconLight as TableCellsLargeIconLightDuotone, TableCellsLargeIconRegular as TableCellsLargeIconRegularDuotone, TableCellsLargeIconThin as TableCellsLargeIconThinDuotone } from "../static/duotone/t.js";
import { TableCellsLargeIconLight as TableCellsLargeIconLightSharp, TableCellsLargeIconRegular as TableCellsLargeIconRegularSharp, TableCellsLargeIconSolid as TableCellsLargeIconSolidSharp, TableCellsLargeIconThin as TableCellsLargeIconThinSharp } from "../static/sharp/t.js";
import { TableCellsLargeIconLight as TableCellsLargeIconLightSharpDuotone, TableCellsLargeIconRegular as TableCellsLargeIconRegularSharpDuotone, TableCellsLargeIconSolid as TableCellsLargeIconSolidSharpDuotone, TableCellsLargeIconThin as TableCellsLargeIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableCellsLargeIconLightClassic,
    "regular": TableCellsLargeIconRegularClassic,
    "solid": TableCellsLargeIconSolidClassic,
    "thin": TableCellsLargeIconThinClassic,
  },
  "duotone": {
    "default": TableCellsLargeIconDefaultDuotone,
    "light": TableCellsLargeIconLightDuotone,
    "regular": TableCellsLargeIconRegularDuotone,
    "thin": TableCellsLargeIconThinDuotone,
  },
  "sharp": {
    "light": TableCellsLargeIconLightSharp,
    "regular": TableCellsLargeIconRegularSharp,
    "solid": TableCellsLargeIconSolidSharp,
    "thin": TableCellsLargeIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableCellsLargeIconLightSharpDuotone,
    "regular": TableCellsLargeIconRegularSharpDuotone,
    "solid": TableCellsLargeIconSolidSharpDuotone,
    "thin": TableCellsLargeIconThinSharpDuotone,
  },
};

export const TableCellsLargeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
