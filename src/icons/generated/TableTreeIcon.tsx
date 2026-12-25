import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableTreeIconLight as TableTreeIconLightClassic, TableTreeIconRegular as TableTreeIconRegularClassic, TableTreeIconSolid as TableTreeIconSolidClassic, TableTreeIconThin as TableTreeIconThinClassic } from "../static/classic/t.js";
import { TableTreeIconDefault as TableTreeIconDefaultDuotone, TableTreeIconLight as TableTreeIconLightDuotone, TableTreeIconRegular as TableTreeIconRegularDuotone, TableTreeIconThin as TableTreeIconThinDuotone } from "../static/duotone/t.js";
import { TableTreeIconLight as TableTreeIconLightSharp, TableTreeIconRegular as TableTreeIconRegularSharp, TableTreeIconSolid as TableTreeIconSolidSharp, TableTreeIconThin as TableTreeIconThinSharp } from "../static/sharp/t.js";
import { TableTreeIconLight as TableTreeIconLightSharpDuotone, TableTreeIconRegular as TableTreeIconRegularSharpDuotone, TableTreeIconSolid as TableTreeIconSolidSharpDuotone, TableTreeIconThin as TableTreeIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableTreeIconLightClassic,
    "regular": TableTreeIconRegularClassic,
    "solid": TableTreeIconSolidClassic,
    "thin": TableTreeIconThinClassic,
  },
  "duotone": {
    "default": TableTreeIconDefaultDuotone,
    "light": TableTreeIconLightDuotone,
    "regular": TableTreeIconRegularDuotone,
    "thin": TableTreeIconThinDuotone,
  },
  "sharp": {
    "light": TableTreeIconLightSharp,
    "regular": TableTreeIconRegularSharp,
    "solid": TableTreeIconSolidSharp,
    "thin": TableTreeIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableTreeIconLightSharpDuotone,
    "regular": TableTreeIconRegularSharpDuotone,
    "solid": TableTreeIconSolidSharpDuotone,
    "thin": TableTreeIconThinSharpDuotone,
  },
};

export const TableTreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
