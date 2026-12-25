import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarProgressQuarterIconLight as BarProgressQuarterIconLightClassic, BarProgressQuarterIconRegular as BarProgressQuarterIconRegularClassic, BarProgressQuarterIconSolid as BarProgressQuarterIconSolidClassic, BarProgressQuarterIconThin as BarProgressQuarterIconThinClassic } from "../static/classic/b.js";
import { BarProgressQuarterIconDefault as BarProgressQuarterIconDefaultDuotone, BarProgressQuarterIconLight as BarProgressQuarterIconLightDuotone, BarProgressQuarterIconRegular as BarProgressQuarterIconRegularDuotone, BarProgressQuarterIconThin as BarProgressQuarterIconThinDuotone } from "../static/duotone/b.js";
import { BarProgressQuarterIconLight as BarProgressQuarterIconLightSharp, BarProgressQuarterIconRegular as BarProgressQuarterIconRegularSharp, BarProgressQuarterIconSolid as BarProgressQuarterIconSolidSharp, BarProgressQuarterIconThin as BarProgressQuarterIconThinSharp } from "../static/sharp/b.js";
import { BarProgressQuarterIconLight as BarProgressQuarterIconLightSharpDuotone, BarProgressQuarterIconRegular as BarProgressQuarterIconRegularSharpDuotone, BarProgressQuarterIconSolid as BarProgressQuarterIconSolidSharpDuotone, BarProgressQuarterIconThin as BarProgressQuarterIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarProgressQuarterIconLightClassic,
    "regular": BarProgressQuarterIconRegularClassic,
    "solid": BarProgressQuarterIconSolidClassic,
    "thin": BarProgressQuarterIconThinClassic,
  },
  "duotone": {
    "default": BarProgressQuarterIconDefaultDuotone,
    "light": BarProgressQuarterIconLightDuotone,
    "regular": BarProgressQuarterIconRegularDuotone,
    "thin": BarProgressQuarterIconThinDuotone,
  },
  "sharp": {
    "light": BarProgressQuarterIconLightSharp,
    "regular": BarProgressQuarterIconRegularSharp,
    "solid": BarProgressQuarterIconSolidSharp,
    "thin": BarProgressQuarterIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarProgressQuarterIconLightSharpDuotone,
    "regular": BarProgressQuarterIconRegularSharpDuotone,
    "solid": BarProgressQuarterIconSolidSharpDuotone,
    "thin": BarProgressQuarterIconThinSharpDuotone,
  },
};

export const BarProgressQuarterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
