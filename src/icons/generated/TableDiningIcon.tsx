import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableDiningIconLight as TableDiningIconLightClassic, TableDiningIconRegular as TableDiningIconRegularClassic, TableDiningIconSolid as TableDiningIconSolidClassic, TableDiningIconThin as TableDiningIconThinClassic } from "../static/classic/t.js";
import { TableDiningIconDefault as TableDiningIconDefaultDuotone, TableDiningIconLight as TableDiningIconLightDuotone, TableDiningIconRegular as TableDiningIconRegularDuotone, TableDiningIconThin as TableDiningIconThinDuotone } from "../static/duotone/t.js";
import { TableDiningIconLight as TableDiningIconLightSharp, TableDiningIconRegular as TableDiningIconRegularSharp, TableDiningIconSolid as TableDiningIconSolidSharp, TableDiningIconThin as TableDiningIconThinSharp } from "../static/sharp/t.js";
import { TableDiningIconLight as TableDiningIconLightSharpDuotone, TableDiningIconRegular as TableDiningIconRegularSharpDuotone, TableDiningIconSolid as TableDiningIconSolidSharpDuotone, TableDiningIconThin as TableDiningIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableDiningIconLightClassic,
    "regular": TableDiningIconRegularClassic,
    "solid": TableDiningIconSolidClassic,
    "thin": TableDiningIconThinClassic,
  },
  "duotone": {
    "default": TableDiningIconDefaultDuotone,
    "light": TableDiningIconLightDuotone,
    "regular": TableDiningIconRegularDuotone,
    "thin": TableDiningIconThinDuotone,
  },
  "sharp": {
    "light": TableDiningIconLightSharp,
    "regular": TableDiningIconRegularSharp,
    "solid": TableDiningIconSolidSharp,
    "thin": TableDiningIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableDiningIconLightSharpDuotone,
    "regular": TableDiningIconRegularSharpDuotone,
    "solid": TableDiningIconSolidSharpDuotone,
    "thin": TableDiningIconThinSharpDuotone,
  },
};

export const TableDiningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
