import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceFrownOpenIconLight as FaceFrownOpenIconLightClassic, FaceFrownOpenIconRegular as FaceFrownOpenIconRegularClassic, FaceFrownOpenIconSolid as FaceFrownOpenIconSolidClassic, FaceFrownOpenIconThin as FaceFrownOpenIconThinClassic } from "../static/classic/f.js";
import { FaceFrownOpenIconDefault as FaceFrownOpenIconDefaultDuotone, FaceFrownOpenIconLight as FaceFrownOpenIconLightDuotone, FaceFrownOpenIconRegular as FaceFrownOpenIconRegularDuotone, FaceFrownOpenIconThin as FaceFrownOpenIconThinDuotone } from "../static/duotone/f.js";
import { FaceFrownOpenIconLight as FaceFrownOpenIconLightSharp, FaceFrownOpenIconRegular as FaceFrownOpenIconRegularSharp, FaceFrownOpenIconSolid as FaceFrownOpenIconSolidSharp, FaceFrownOpenIconThin as FaceFrownOpenIconThinSharp } from "../static/sharp/f.js";
import { FaceFrownOpenIconLight as FaceFrownOpenIconLightSharpDuotone, FaceFrownOpenIconRegular as FaceFrownOpenIconRegularSharpDuotone, FaceFrownOpenIconSolid as FaceFrownOpenIconSolidSharpDuotone, FaceFrownOpenIconThin as FaceFrownOpenIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceFrownOpenIconLightClassic,
    "regular": FaceFrownOpenIconRegularClassic,
    "solid": FaceFrownOpenIconSolidClassic,
    "thin": FaceFrownOpenIconThinClassic,
  },
  "duotone": {
    "default": FaceFrownOpenIconDefaultDuotone,
    "light": FaceFrownOpenIconLightDuotone,
    "regular": FaceFrownOpenIconRegularDuotone,
    "thin": FaceFrownOpenIconThinDuotone,
  },
  "sharp": {
    "light": FaceFrownOpenIconLightSharp,
    "regular": FaceFrownOpenIconRegularSharp,
    "solid": FaceFrownOpenIconSolidSharp,
    "thin": FaceFrownOpenIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceFrownOpenIconLightSharpDuotone,
    "regular": FaceFrownOpenIconRegularSharpDuotone,
    "solid": FaceFrownOpenIconSolidSharpDuotone,
    "thin": FaceFrownOpenIconThinSharpDuotone,
  },
};

export const FaceFrownOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
