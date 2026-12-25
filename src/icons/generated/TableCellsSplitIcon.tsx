import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableCellsSplitIconLight as TableCellsSplitIconLightClassic, TableCellsSplitIconRegular as TableCellsSplitIconRegularClassic, TableCellsSplitIconSolid as TableCellsSplitIconSolidClassic, TableCellsSplitIconThin as TableCellsSplitIconThinClassic } from "../static/classic/t.js";
import { TableCellsSplitIconDefault as TableCellsSplitIconDefaultDuotone, TableCellsSplitIconLight as TableCellsSplitIconLightDuotone, TableCellsSplitIconRegular as TableCellsSplitIconRegularDuotone, TableCellsSplitIconThin as TableCellsSplitIconThinDuotone } from "../static/duotone/t.js";
import { TableCellsSplitIconLight as TableCellsSplitIconLightSharp, TableCellsSplitIconRegular as TableCellsSplitIconRegularSharp, TableCellsSplitIconSolid as TableCellsSplitIconSolidSharp, TableCellsSplitIconThin as TableCellsSplitIconThinSharp } from "../static/sharp/t.js";
import { TableCellsSplitIconLight as TableCellsSplitIconLightSharpDuotone, TableCellsSplitIconRegular as TableCellsSplitIconRegularSharpDuotone, TableCellsSplitIconSolid as TableCellsSplitIconSolidSharpDuotone, TableCellsSplitIconThin as TableCellsSplitIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableCellsSplitIconLightClassic,
    "regular": TableCellsSplitIconRegularClassic,
    "solid": TableCellsSplitIconSolidClassic,
    "thin": TableCellsSplitIconThinClassic,
  },
  "duotone": {
    "default": TableCellsSplitIconDefaultDuotone,
    "light": TableCellsSplitIconLightDuotone,
    "regular": TableCellsSplitIconRegularDuotone,
    "thin": TableCellsSplitIconThinDuotone,
  },
  "sharp": {
    "light": TableCellsSplitIconLightSharp,
    "regular": TableCellsSplitIconRegularSharp,
    "solid": TableCellsSplitIconSolidSharp,
    "thin": TableCellsSplitIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableCellsSplitIconLightSharpDuotone,
    "regular": TableCellsSplitIconRegularSharpDuotone,
    "solid": TableCellsSplitIconSolidSharpDuotone,
    "thin": TableCellsSplitIconThinSharpDuotone,
  },
};

export const TableCellsSplitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
