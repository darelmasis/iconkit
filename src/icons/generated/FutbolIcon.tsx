import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FutbolIconLight as FutbolIconLightClassic, FutbolIconRegular as FutbolIconRegularClassic, FutbolIconSolid as FutbolIconSolidClassic, FutbolIconThin as FutbolIconThinClassic } from "../static/classic/f.js";
import { FutbolIconDefault as FutbolIconDefaultDuotone, FutbolIconLight as FutbolIconLightDuotone, FutbolIconRegular as FutbolIconRegularDuotone, FutbolIconThin as FutbolIconThinDuotone } from "../static/duotone/f.js";
import { FutbolIconLight as FutbolIconLightSharp, FutbolIconRegular as FutbolIconRegularSharp, FutbolIconSolid as FutbolIconSolidSharp, FutbolIconThin as FutbolIconThinSharp } from "../static/sharp/f.js";
import { FutbolIconLight as FutbolIconLightSharpDuotone, FutbolIconRegular as FutbolIconRegularSharpDuotone, FutbolIconSolid as FutbolIconSolidSharpDuotone, FutbolIconThin as FutbolIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FutbolIconLightClassic,
    "regular": FutbolIconRegularClassic,
    "solid": FutbolIconSolidClassic,
    "thin": FutbolIconThinClassic,
  },
  "duotone": {
    "default": FutbolIconDefaultDuotone,
    "light": FutbolIconLightDuotone,
    "regular": FutbolIconRegularDuotone,
    "thin": FutbolIconThinDuotone,
  },
  "sharp": {
    "light": FutbolIconLightSharp,
    "regular": FutbolIconRegularSharp,
    "solid": FutbolIconSolidSharp,
    "thin": FutbolIconThinSharp,
  },
  "sharp-duotone": {
    "light": FutbolIconLightSharpDuotone,
    "regular": FutbolIconRegularSharpDuotone,
    "solid": FutbolIconSolidSharpDuotone,
    "thin": FutbolIconThinSharpDuotone,
  },
};

export const FutbolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
