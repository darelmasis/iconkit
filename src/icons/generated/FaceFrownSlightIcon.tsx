import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceFrownSlightIconLight as FaceFrownSlightIconLightClassic, FaceFrownSlightIconRegular as FaceFrownSlightIconRegularClassic, FaceFrownSlightIconSolid as FaceFrownSlightIconSolidClassic, FaceFrownSlightIconThin as FaceFrownSlightIconThinClassic } from "../static/classic/f.js";
import { FaceFrownSlightIconDefault as FaceFrownSlightIconDefaultDuotone, FaceFrownSlightIconLight as FaceFrownSlightIconLightDuotone, FaceFrownSlightIconRegular as FaceFrownSlightIconRegularDuotone, FaceFrownSlightIconThin as FaceFrownSlightIconThinDuotone } from "../static/duotone/f.js";
import { FaceFrownSlightIconLight as FaceFrownSlightIconLightSharp, FaceFrownSlightIconRegular as FaceFrownSlightIconRegularSharp, FaceFrownSlightIconSolid as FaceFrownSlightIconSolidSharp, FaceFrownSlightIconThin as FaceFrownSlightIconThinSharp } from "../static/sharp/f.js";
import { FaceFrownSlightIconLight as FaceFrownSlightIconLightSharpDuotone, FaceFrownSlightIconRegular as FaceFrownSlightIconRegularSharpDuotone, FaceFrownSlightIconSolid as FaceFrownSlightIconSolidSharpDuotone, FaceFrownSlightIconThin as FaceFrownSlightIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceFrownSlightIconLightClassic,
    "regular": FaceFrownSlightIconRegularClassic,
    "solid": FaceFrownSlightIconSolidClassic,
    "thin": FaceFrownSlightIconThinClassic,
  },
  "duotone": {
    "default": FaceFrownSlightIconDefaultDuotone,
    "light": FaceFrownSlightIconLightDuotone,
    "regular": FaceFrownSlightIconRegularDuotone,
    "thin": FaceFrownSlightIconThinDuotone,
  },
  "sharp": {
    "light": FaceFrownSlightIconLightSharp,
    "regular": FaceFrownSlightIconRegularSharp,
    "solid": FaceFrownSlightIconSolidSharp,
    "thin": FaceFrownSlightIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceFrownSlightIconLightSharpDuotone,
    "regular": FaceFrownSlightIconRegularSharpDuotone,
    "solid": FaceFrownSlightIconSolidSharpDuotone,
    "thin": FaceFrownSlightIconThinSharpDuotone,
  },
};

export const FaceFrownSlightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
