import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoonFullInverseIconLight as MoonFullInverseIconLightClassic, MoonFullInverseIconRegular as MoonFullInverseIconRegularClassic, MoonFullInverseIconSolid as MoonFullInverseIconSolidClassic, MoonFullInverseIconThin as MoonFullInverseIconThinClassic } from "../static/classic/m.js";
import { MoonFullInverseIconDefault as MoonFullInverseIconDefaultDuotone, MoonFullInverseIconLight as MoonFullInverseIconLightDuotone, MoonFullInverseIconRegular as MoonFullInverseIconRegularDuotone, MoonFullInverseIconThin as MoonFullInverseIconThinDuotone } from "../static/duotone/m.js";
import { MoonFullInverseIconLight as MoonFullInverseIconLightSharp, MoonFullInverseIconRegular as MoonFullInverseIconRegularSharp, MoonFullInverseIconSolid as MoonFullInverseIconSolidSharp, MoonFullInverseIconThin as MoonFullInverseIconThinSharp } from "../static/sharp/m.js";
import { MoonFullInverseIconLight as MoonFullInverseIconLightSharpDuotone, MoonFullInverseIconRegular as MoonFullInverseIconRegularSharpDuotone, MoonFullInverseIconSolid as MoonFullInverseIconSolidSharpDuotone, MoonFullInverseIconThin as MoonFullInverseIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoonFullInverseIconLightClassic,
    "regular": MoonFullInverseIconRegularClassic,
    "solid": MoonFullInverseIconSolidClassic,
    "thin": MoonFullInverseIconThinClassic,
  },
  "duotone": {
    "default": MoonFullInverseIconDefaultDuotone,
    "light": MoonFullInverseIconLightDuotone,
    "regular": MoonFullInverseIconRegularDuotone,
    "thin": MoonFullInverseIconThinDuotone,
  },
  "sharp": {
    "light": MoonFullInverseIconLightSharp,
    "regular": MoonFullInverseIconRegularSharp,
    "solid": MoonFullInverseIconSolidSharp,
    "thin": MoonFullInverseIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoonFullInverseIconLightSharpDuotone,
    "regular": MoonFullInverseIconRegularSharpDuotone,
    "solid": MoonFullInverseIconSolidSharpDuotone,
    "thin": MoonFullInverseIconThinSharpDuotone,
  },
};

export const MoonFullInverseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
