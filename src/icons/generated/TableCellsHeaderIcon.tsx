import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableCellsHeaderIconLight as TableCellsHeaderIconLightClassic, TableCellsHeaderIconRegular as TableCellsHeaderIconRegularClassic, TableCellsHeaderIconSolid as TableCellsHeaderIconSolidClassic, TableCellsHeaderIconThin as TableCellsHeaderIconThinClassic } from "../static/classic/t.js";
import { TableCellsHeaderIconDefault as TableCellsHeaderIconDefaultDuotone, TableCellsHeaderIconLight as TableCellsHeaderIconLightDuotone, TableCellsHeaderIconRegular as TableCellsHeaderIconRegularDuotone, TableCellsHeaderIconThin as TableCellsHeaderIconThinDuotone } from "../static/duotone/t.js";
import { TableCellsHeaderIconLight as TableCellsHeaderIconLightSharp, TableCellsHeaderIconRegular as TableCellsHeaderIconRegularSharp, TableCellsHeaderIconSolid as TableCellsHeaderIconSolidSharp, TableCellsHeaderIconThin as TableCellsHeaderIconThinSharp } from "../static/sharp/t.js";
import { TableCellsHeaderIconLight as TableCellsHeaderIconLightSharpDuotone, TableCellsHeaderIconRegular as TableCellsHeaderIconRegularSharpDuotone, TableCellsHeaderIconSolid as TableCellsHeaderIconSolidSharpDuotone, TableCellsHeaderIconThin as TableCellsHeaderIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableCellsHeaderIconLightClassic,
    "regular": TableCellsHeaderIconRegularClassic,
    "solid": TableCellsHeaderIconSolidClassic,
    "thin": TableCellsHeaderIconThinClassic,
  },
  "duotone": {
    "default": TableCellsHeaderIconDefaultDuotone,
    "light": TableCellsHeaderIconLightDuotone,
    "regular": TableCellsHeaderIconRegularDuotone,
    "thin": TableCellsHeaderIconThinDuotone,
  },
  "sharp": {
    "light": TableCellsHeaderIconLightSharp,
    "regular": TableCellsHeaderIconRegularSharp,
    "solid": TableCellsHeaderIconSolidSharp,
    "thin": TableCellsHeaderIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableCellsHeaderIconLightSharpDuotone,
    "regular": TableCellsHeaderIconRegularSharpDuotone,
    "solid": TableCellsHeaderIconSolidSharpDuotone,
    "thin": TableCellsHeaderIconThinSharpDuotone,
  },
};

export const TableCellsHeaderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
