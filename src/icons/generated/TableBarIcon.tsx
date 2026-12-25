import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableBarIconLight as TableBarIconLightClassic, TableBarIconRegular as TableBarIconRegularClassic, TableBarIconSolid as TableBarIconSolidClassic, TableBarIconThin as TableBarIconThinClassic } from "../static/classic/t.js";
import { TableBarIconDefault as TableBarIconDefaultDuotone, TableBarIconLight as TableBarIconLightDuotone, TableBarIconRegular as TableBarIconRegularDuotone, TableBarIconThin as TableBarIconThinDuotone } from "../static/duotone/t.js";
import { TableBarIconLight as TableBarIconLightSharp, TableBarIconRegular as TableBarIconRegularSharp, TableBarIconSolid as TableBarIconSolidSharp, TableBarIconThin as TableBarIconThinSharp } from "../static/sharp/t.js";
import { TableBarIconLight as TableBarIconLightSharpDuotone, TableBarIconRegular as TableBarIconRegularSharpDuotone, TableBarIconSolid as TableBarIconSolidSharpDuotone, TableBarIconThin as TableBarIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableBarIconLightClassic,
    "regular": TableBarIconRegularClassic,
    "solid": TableBarIconSolidClassic,
    "thin": TableBarIconThinClassic,
  },
  "duotone": {
    "default": TableBarIconDefaultDuotone,
    "light": TableBarIconLightDuotone,
    "regular": TableBarIconRegularDuotone,
    "thin": TableBarIconThinDuotone,
  },
  "sharp": {
    "light": TableBarIconLightSharp,
    "regular": TableBarIconRegularSharp,
    "solid": TableBarIconSolidSharp,
    "thin": TableBarIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableBarIconLightSharpDuotone,
    "regular": TableBarIconRegularSharpDuotone,
    "solid": TableBarIconSolidSharpDuotone,
    "thin": TableBarIconThinSharpDuotone,
  },
};

export const TableBarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
