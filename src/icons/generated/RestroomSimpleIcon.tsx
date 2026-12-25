import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RestroomSimpleIconLight as RestroomSimpleIconLightClassic, RestroomSimpleIconRegular as RestroomSimpleIconRegularClassic, RestroomSimpleIconSolid as RestroomSimpleIconSolidClassic, RestroomSimpleIconThin as RestroomSimpleIconThinClassic } from "../static/classic/r.js";
import { RestroomSimpleIconDefault as RestroomSimpleIconDefaultDuotone, RestroomSimpleIconLight as RestroomSimpleIconLightDuotone, RestroomSimpleIconRegular as RestroomSimpleIconRegularDuotone, RestroomSimpleIconThin as RestroomSimpleIconThinDuotone } from "../static/duotone/r.js";
import { RestroomSimpleIconLight as RestroomSimpleIconLightSharp, RestroomSimpleIconRegular as RestroomSimpleIconRegularSharp, RestroomSimpleIconSolid as RestroomSimpleIconSolidSharp, RestroomSimpleIconThin as RestroomSimpleIconThinSharp } from "../static/sharp/r.js";
import { RestroomSimpleIconLight as RestroomSimpleIconLightSharpDuotone, RestroomSimpleIconRegular as RestroomSimpleIconRegularSharpDuotone, RestroomSimpleIconSolid as RestroomSimpleIconSolidSharpDuotone, RestroomSimpleIconThin as RestroomSimpleIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RestroomSimpleIconLightClassic,
    "regular": RestroomSimpleIconRegularClassic,
    "solid": RestroomSimpleIconSolidClassic,
    "thin": RestroomSimpleIconThinClassic,
  },
  "duotone": {
    "default": RestroomSimpleIconDefaultDuotone,
    "light": RestroomSimpleIconLightDuotone,
    "regular": RestroomSimpleIconRegularDuotone,
    "thin": RestroomSimpleIconThinDuotone,
  },
  "sharp": {
    "light": RestroomSimpleIconLightSharp,
    "regular": RestroomSimpleIconRegularSharp,
    "solid": RestroomSimpleIconSolidSharp,
    "thin": RestroomSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": RestroomSimpleIconLightSharpDuotone,
    "regular": RestroomSimpleIconRegularSharpDuotone,
    "solid": RestroomSimpleIconSolidSharpDuotone,
    "thin": RestroomSimpleIconThinSharpDuotone,
  },
};

export const RestroomSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
