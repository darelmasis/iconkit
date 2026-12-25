import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableLayoutIconLight as TableLayoutIconLightClassic, TableLayoutIconRegular as TableLayoutIconRegularClassic, TableLayoutIconSolid as TableLayoutIconSolidClassic, TableLayoutIconThin as TableLayoutIconThinClassic } from "../static/classic/t.js";
import { TableLayoutIconDefault as TableLayoutIconDefaultDuotone, TableLayoutIconLight as TableLayoutIconLightDuotone, TableLayoutIconRegular as TableLayoutIconRegularDuotone, TableLayoutIconThin as TableLayoutIconThinDuotone } from "../static/duotone/t.js";
import { TableLayoutIconLight as TableLayoutIconLightSharp, TableLayoutIconRegular as TableLayoutIconRegularSharp, TableLayoutIconSolid as TableLayoutIconSolidSharp, TableLayoutIconThin as TableLayoutIconThinSharp } from "../static/sharp/t.js";
import { TableLayoutIconLight as TableLayoutIconLightSharpDuotone, TableLayoutIconRegular as TableLayoutIconRegularSharpDuotone, TableLayoutIconSolid as TableLayoutIconSolidSharpDuotone, TableLayoutIconThin as TableLayoutIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableLayoutIconLightClassic,
    "regular": TableLayoutIconRegularClassic,
    "solid": TableLayoutIconSolidClassic,
    "thin": TableLayoutIconThinClassic,
  },
  "duotone": {
    "default": TableLayoutIconDefaultDuotone,
    "light": TableLayoutIconLightDuotone,
    "regular": TableLayoutIconRegularDuotone,
    "thin": TableLayoutIconThinDuotone,
  },
  "sharp": {
    "light": TableLayoutIconLightSharp,
    "regular": TableLayoutIconRegularSharp,
    "solid": TableLayoutIconSolidSharp,
    "thin": TableLayoutIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableLayoutIconLightSharpDuotone,
    "regular": TableLayoutIconRegularSharpDuotone,
    "solid": TableLayoutIconSolidSharpDuotone,
    "thin": TableLayoutIconThinSharpDuotone,
  },
};

export const TableLayoutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
