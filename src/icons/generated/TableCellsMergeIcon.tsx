import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableCellsMergeIconLight as TableCellsMergeIconLightClassic, TableCellsMergeIconRegular as TableCellsMergeIconRegularClassic, TableCellsMergeIconSolid as TableCellsMergeIconSolidClassic, TableCellsMergeIconThin as TableCellsMergeIconThinClassic } from "../static/classic/t.js";
import { TableCellsMergeIconDefault as TableCellsMergeIconDefaultDuotone, TableCellsMergeIconLight as TableCellsMergeIconLightDuotone, TableCellsMergeIconRegular as TableCellsMergeIconRegularDuotone, TableCellsMergeIconThin as TableCellsMergeIconThinDuotone } from "../static/duotone/t.js";
import { TableCellsMergeIconLight as TableCellsMergeIconLightSharp, TableCellsMergeIconRegular as TableCellsMergeIconRegularSharp, TableCellsMergeIconSolid as TableCellsMergeIconSolidSharp, TableCellsMergeIconThin as TableCellsMergeIconThinSharp } from "../static/sharp/t.js";
import { TableCellsMergeIconLight as TableCellsMergeIconLightSharpDuotone, TableCellsMergeIconRegular as TableCellsMergeIconRegularSharpDuotone, TableCellsMergeIconSolid as TableCellsMergeIconSolidSharpDuotone, TableCellsMergeIconThin as TableCellsMergeIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableCellsMergeIconLightClassic,
    "regular": TableCellsMergeIconRegularClassic,
    "solid": TableCellsMergeIconSolidClassic,
    "thin": TableCellsMergeIconThinClassic,
  },
  "duotone": {
    "default": TableCellsMergeIconDefaultDuotone,
    "light": TableCellsMergeIconLightDuotone,
    "regular": TableCellsMergeIconRegularDuotone,
    "thin": TableCellsMergeIconThinDuotone,
  },
  "sharp": {
    "light": TableCellsMergeIconLightSharp,
    "regular": TableCellsMergeIconRegularSharp,
    "solid": TableCellsMergeIconSolidSharp,
    "thin": TableCellsMergeIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableCellsMergeIconLightSharpDuotone,
    "regular": TableCellsMergeIconRegularSharpDuotone,
    "solid": TableCellsMergeIconSolidSharpDuotone,
    "thin": TableCellsMergeIconThinSharpDuotone,
  },
};

export const TableCellsMergeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
