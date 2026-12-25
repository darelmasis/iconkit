import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoonFirstQuarterInverseIconLight as MoonFirstQuarterInverseIconLightClassic, MoonFirstQuarterInverseIconRegular as MoonFirstQuarterInverseIconRegularClassic, MoonFirstQuarterInverseIconSolid as MoonFirstQuarterInverseIconSolidClassic, MoonFirstQuarterInverseIconThin as MoonFirstQuarterInverseIconThinClassic } from "../static/classic/m.js";
import { MoonFirstQuarterInverseIconDefault as MoonFirstQuarterInverseIconDefaultDuotone, MoonFirstQuarterInverseIconLight as MoonFirstQuarterInverseIconLightDuotone, MoonFirstQuarterInverseIconRegular as MoonFirstQuarterInverseIconRegularDuotone, MoonFirstQuarterInverseIconThin as MoonFirstQuarterInverseIconThinDuotone } from "../static/duotone/m.js";
import { MoonFirstQuarterInverseIconLight as MoonFirstQuarterInverseIconLightSharp, MoonFirstQuarterInverseIconRegular as MoonFirstQuarterInverseIconRegularSharp, MoonFirstQuarterInverseIconSolid as MoonFirstQuarterInverseIconSolidSharp, MoonFirstQuarterInverseIconThin as MoonFirstQuarterInverseIconThinSharp } from "../static/sharp/m.js";
import { MoonFirstQuarterInverseIconLight as MoonFirstQuarterInverseIconLightSharpDuotone, MoonFirstQuarterInverseIconRegular as MoonFirstQuarterInverseIconRegularSharpDuotone, MoonFirstQuarterInverseIconSolid as MoonFirstQuarterInverseIconSolidSharpDuotone, MoonFirstQuarterInverseIconThin as MoonFirstQuarterInverseIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoonFirstQuarterInverseIconLightClassic,
    "regular": MoonFirstQuarterInverseIconRegularClassic,
    "solid": MoonFirstQuarterInverseIconSolidClassic,
    "thin": MoonFirstQuarterInverseIconThinClassic,
  },
  "duotone": {
    "default": MoonFirstQuarterInverseIconDefaultDuotone,
    "light": MoonFirstQuarterInverseIconLightDuotone,
    "regular": MoonFirstQuarterInverseIconRegularDuotone,
    "thin": MoonFirstQuarterInverseIconThinDuotone,
  },
  "sharp": {
    "light": MoonFirstQuarterInverseIconLightSharp,
    "regular": MoonFirstQuarterInverseIconRegularSharp,
    "solid": MoonFirstQuarterInverseIconSolidSharp,
    "thin": MoonFirstQuarterInverseIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoonFirstQuarterInverseIconLightSharpDuotone,
    "regular": MoonFirstQuarterInverseIconRegularSharpDuotone,
    "solid": MoonFirstQuarterInverseIconSolidSharpDuotone,
    "thin": MoonFirstQuarterInverseIconThinSharpDuotone,
  },
};

export const MoonFirstQuarterInverseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
