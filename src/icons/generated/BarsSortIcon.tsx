import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarsSortIconLight as BarsSortIconLightClassic, BarsSortIconRegular as BarsSortIconRegularClassic, BarsSortIconSolid as BarsSortIconSolidClassic, BarsSortIconThin as BarsSortIconThinClassic } from "../static/classic/b.js";
import { BarsSortIconDefault as BarsSortIconDefaultDuotone, BarsSortIconLight as BarsSortIconLightDuotone, BarsSortIconRegular as BarsSortIconRegularDuotone, BarsSortIconThin as BarsSortIconThinDuotone } from "../static/duotone/b.js";
import { BarsSortIconLight as BarsSortIconLightSharp, BarsSortIconRegular as BarsSortIconRegularSharp, BarsSortIconSolid as BarsSortIconSolidSharp, BarsSortIconThin as BarsSortIconThinSharp } from "../static/sharp/b.js";
import { BarsSortIconLight as BarsSortIconLightSharpDuotone, BarsSortIconRegular as BarsSortIconRegularSharpDuotone, BarsSortIconSolid as BarsSortIconSolidSharpDuotone, BarsSortIconThin as BarsSortIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarsSortIconLightClassic,
    "regular": BarsSortIconRegularClassic,
    "solid": BarsSortIconSolidClassic,
    "thin": BarsSortIconThinClassic,
  },
  "duotone": {
    "default": BarsSortIconDefaultDuotone,
    "light": BarsSortIconLightDuotone,
    "regular": BarsSortIconRegularDuotone,
    "thin": BarsSortIconThinDuotone,
  },
  "sharp": {
    "light": BarsSortIconLightSharp,
    "regular": BarsSortIconRegularSharp,
    "solid": BarsSortIconSolidSharp,
    "thin": BarsSortIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarsSortIconLightSharpDuotone,
    "regular": BarsSortIconRegularSharpDuotone,
    "solid": BarsSortIconSolidSharpDuotone,
    "thin": BarsSortIconThinSharpDuotone,
  },
};

export const BarsSortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
