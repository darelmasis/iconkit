import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceDiagonalMouthIconLight as FaceDiagonalMouthIconLightClassic, FaceDiagonalMouthIconRegular as FaceDiagonalMouthIconRegularClassic, FaceDiagonalMouthIconSolid as FaceDiagonalMouthIconSolidClassic, FaceDiagonalMouthIconThin as FaceDiagonalMouthIconThinClassic } from "../static/classic/f.js";
import { FaceDiagonalMouthIconDefault as FaceDiagonalMouthIconDefaultDuotone, FaceDiagonalMouthIconLight as FaceDiagonalMouthIconLightDuotone, FaceDiagonalMouthIconRegular as FaceDiagonalMouthIconRegularDuotone, FaceDiagonalMouthIconThin as FaceDiagonalMouthIconThinDuotone } from "../static/duotone/f.js";
import { FaceDiagonalMouthIconLight as FaceDiagonalMouthIconLightSharp, FaceDiagonalMouthIconRegular as FaceDiagonalMouthIconRegularSharp, FaceDiagonalMouthIconSolid as FaceDiagonalMouthIconSolidSharp, FaceDiagonalMouthIconThin as FaceDiagonalMouthIconThinSharp } from "../static/sharp/f.js";
import { FaceDiagonalMouthIconLight as FaceDiagonalMouthIconLightSharpDuotone, FaceDiagonalMouthIconRegular as FaceDiagonalMouthIconRegularSharpDuotone, FaceDiagonalMouthIconSolid as FaceDiagonalMouthIconSolidSharpDuotone, FaceDiagonalMouthIconThin as FaceDiagonalMouthIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceDiagonalMouthIconLightClassic,
    "regular": FaceDiagonalMouthIconRegularClassic,
    "solid": FaceDiagonalMouthIconSolidClassic,
    "thin": FaceDiagonalMouthIconThinClassic,
  },
  "duotone": {
    "default": FaceDiagonalMouthIconDefaultDuotone,
    "light": FaceDiagonalMouthIconLightDuotone,
    "regular": FaceDiagonalMouthIconRegularDuotone,
    "thin": FaceDiagonalMouthIconThinDuotone,
  },
  "sharp": {
    "light": FaceDiagonalMouthIconLightSharp,
    "regular": FaceDiagonalMouthIconRegularSharp,
    "solid": FaceDiagonalMouthIconSolidSharp,
    "thin": FaceDiagonalMouthIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceDiagonalMouthIconLightSharpDuotone,
    "regular": FaceDiagonalMouthIconRegularSharpDuotone,
    "solid": FaceDiagonalMouthIconSolidSharpDuotone,
    "thin": FaceDiagonalMouthIconThinSharpDuotone,
  },
};

export const FaceDiagonalMouthIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
