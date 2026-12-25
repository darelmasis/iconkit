import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableRowsAddAboveIconLight as TableRowsAddAboveIconLightClassic, TableRowsAddAboveIconRegular as TableRowsAddAboveIconRegularClassic, TableRowsAddAboveIconSolid as TableRowsAddAboveIconSolidClassic, TableRowsAddAboveIconThin as TableRowsAddAboveIconThinClassic } from "../static/classic/t.js";
import { TableRowsAddAboveIconDefault as TableRowsAddAboveIconDefaultDuotone, TableRowsAddAboveIconLight as TableRowsAddAboveIconLightDuotone, TableRowsAddAboveIconRegular as TableRowsAddAboveIconRegularDuotone, TableRowsAddAboveIconThin as TableRowsAddAboveIconThinDuotone } from "../static/duotone/t.js";
import { TableRowsAddAboveIconLight as TableRowsAddAboveIconLightSharp, TableRowsAddAboveIconRegular as TableRowsAddAboveIconRegularSharp, TableRowsAddAboveIconSolid as TableRowsAddAboveIconSolidSharp, TableRowsAddAboveIconThin as TableRowsAddAboveIconThinSharp } from "../static/sharp/t.js";
import { TableRowsAddAboveIconLight as TableRowsAddAboveIconLightSharpDuotone, TableRowsAddAboveIconRegular as TableRowsAddAboveIconRegularSharpDuotone, TableRowsAddAboveIconSolid as TableRowsAddAboveIconSolidSharpDuotone, TableRowsAddAboveIconThin as TableRowsAddAboveIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableRowsAddAboveIconLightClassic,
    "regular": TableRowsAddAboveIconRegularClassic,
    "solid": TableRowsAddAboveIconSolidClassic,
    "thin": TableRowsAddAboveIconThinClassic,
  },
  "duotone": {
    "default": TableRowsAddAboveIconDefaultDuotone,
    "light": TableRowsAddAboveIconLightDuotone,
    "regular": TableRowsAddAboveIconRegularDuotone,
    "thin": TableRowsAddAboveIconThinDuotone,
  },
  "sharp": {
    "light": TableRowsAddAboveIconLightSharp,
    "regular": TableRowsAddAboveIconRegularSharp,
    "solid": TableRowsAddAboveIconSolidSharp,
    "thin": TableRowsAddAboveIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableRowsAddAboveIconLightSharpDuotone,
    "regular": TableRowsAddAboveIconRegularSharpDuotone,
    "solid": TableRowsAddAboveIconSolidSharpDuotone,
    "thin": TableRowsAddAboveIconThinSharpDuotone,
  },
};

export const TableRowsAddAboveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
