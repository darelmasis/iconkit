import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableRowsRemoveBelowIconLight as TableRowsRemoveBelowIconLightClassic, TableRowsRemoveBelowIconRegular as TableRowsRemoveBelowIconRegularClassic, TableRowsRemoveBelowIconSolid as TableRowsRemoveBelowIconSolidClassic, TableRowsRemoveBelowIconThin as TableRowsRemoveBelowIconThinClassic } from "../static/classic/t.js";
import { TableRowsRemoveBelowIconDefault as TableRowsRemoveBelowIconDefaultDuotone, TableRowsRemoveBelowIconLight as TableRowsRemoveBelowIconLightDuotone, TableRowsRemoveBelowIconRegular as TableRowsRemoveBelowIconRegularDuotone, TableRowsRemoveBelowIconThin as TableRowsRemoveBelowIconThinDuotone } from "../static/duotone/t.js";
import { TableRowsRemoveBelowIconLight as TableRowsRemoveBelowIconLightSharp, TableRowsRemoveBelowIconRegular as TableRowsRemoveBelowIconRegularSharp, TableRowsRemoveBelowIconSolid as TableRowsRemoveBelowIconSolidSharp, TableRowsRemoveBelowIconThin as TableRowsRemoveBelowIconThinSharp } from "../static/sharp/t.js";
import { TableRowsRemoveBelowIconLight as TableRowsRemoveBelowIconLightSharpDuotone, TableRowsRemoveBelowIconRegular as TableRowsRemoveBelowIconRegularSharpDuotone, TableRowsRemoveBelowIconSolid as TableRowsRemoveBelowIconSolidSharpDuotone, TableRowsRemoveBelowIconThin as TableRowsRemoveBelowIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableRowsRemoveBelowIconLightClassic,
    "regular": TableRowsRemoveBelowIconRegularClassic,
    "solid": TableRowsRemoveBelowIconSolidClassic,
    "thin": TableRowsRemoveBelowIconThinClassic,
  },
  "duotone": {
    "default": TableRowsRemoveBelowIconDefaultDuotone,
    "light": TableRowsRemoveBelowIconLightDuotone,
    "regular": TableRowsRemoveBelowIconRegularDuotone,
    "thin": TableRowsRemoveBelowIconThinDuotone,
  },
  "sharp": {
    "light": TableRowsRemoveBelowIconLightSharp,
    "regular": TableRowsRemoveBelowIconRegularSharp,
    "solid": TableRowsRemoveBelowIconSolidSharp,
    "thin": TableRowsRemoveBelowIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableRowsRemoveBelowIconLightSharpDuotone,
    "regular": TableRowsRemoveBelowIconRegularSharpDuotone,
    "solid": TableRowsRemoveBelowIconSolidSharpDuotone,
    "thin": TableRowsRemoveBelowIconThinSharpDuotone,
  },
};

export const TableRowsRemoveBelowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
