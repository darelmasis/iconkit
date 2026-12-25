import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RestroomIconLight as RestroomIconLightClassic, RestroomIconRegular as RestroomIconRegularClassic, RestroomIconSolid as RestroomIconSolidClassic, RestroomIconThin as RestroomIconThinClassic } from "../static/classic/r.js";
import { RestroomIconDefault as RestroomIconDefaultDuotone, RestroomIconLight as RestroomIconLightDuotone, RestroomIconRegular as RestroomIconRegularDuotone, RestroomIconThin as RestroomIconThinDuotone } from "../static/duotone/r.js";
import { RestroomIconLight as RestroomIconLightSharp, RestroomIconRegular as RestroomIconRegularSharp, RestroomIconSolid as RestroomIconSolidSharp, RestroomIconThin as RestroomIconThinSharp } from "../static/sharp/r.js";
import { RestroomIconLight as RestroomIconLightSharpDuotone, RestroomIconRegular as RestroomIconRegularSharpDuotone, RestroomIconSolid as RestroomIconSolidSharpDuotone, RestroomIconThin as RestroomIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RestroomIconLightClassic,
    "regular": RestroomIconRegularClassic,
    "solid": RestroomIconSolidClassic,
    "thin": RestroomIconThinClassic,
  },
  "duotone": {
    "default": RestroomIconDefaultDuotone,
    "light": RestroomIconLightDuotone,
    "regular": RestroomIconRegularDuotone,
    "thin": RestroomIconThinDuotone,
  },
  "sharp": {
    "light": RestroomIconLightSharp,
    "regular": RestroomIconRegularSharp,
    "solid": RestroomIconSolidSharp,
    "thin": RestroomIconThinSharp,
  },
  "sharp-duotone": {
    "light": RestroomIconLightSharpDuotone,
    "regular": RestroomIconRegularSharpDuotone,
    "solid": RestroomIconSolidSharpDuotone,
    "thin": RestroomIconThinSharpDuotone,
  },
};

export const RestroomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
