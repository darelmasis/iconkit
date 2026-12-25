import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VolleyballIconLight as VolleyballIconLightClassic, VolleyballIconRegular as VolleyballIconRegularClassic, VolleyballIconSolid as VolleyballIconSolidClassic, VolleyballIconThin as VolleyballIconThinClassic } from "../static/classic/v.js";
import { VolleyballIconDefault as VolleyballIconDefaultDuotone, VolleyballIconLight as VolleyballIconLightDuotone, VolleyballIconRegular as VolleyballIconRegularDuotone, VolleyballIconThin as VolleyballIconThinDuotone } from "../static/duotone/v.js";
import { VolleyballIconLight as VolleyballIconLightSharp, VolleyballIconRegular as VolleyballIconRegularSharp, VolleyballIconSolid as VolleyballIconSolidSharp, VolleyballIconThin as VolleyballIconThinSharp } from "../static/sharp/v.js";
import { VolleyballIconLight as VolleyballIconLightSharpDuotone, VolleyballIconRegular as VolleyballIconRegularSharpDuotone, VolleyballIconSolid as VolleyballIconSolidSharpDuotone, VolleyballIconThin as VolleyballIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VolleyballIconLightClassic,
    "regular": VolleyballIconRegularClassic,
    "solid": VolleyballIconSolidClassic,
    "thin": VolleyballIconThinClassic,
  },
  "duotone": {
    "default": VolleyballIconDefaultDuotone,
    "light": VolleyballIconLightDuotone,
    "regular": VolleyballIconRegularDuotone,
    "thin": VolleyballIconThinDuotone,
  },
  "sharp": {
    "light": VolleyballIconLightSharp,
    "regular": VolleyballIconRegularSharp,
    "solid": VolleyballIconSolidSharp,
    "thin": VolleyballIconThinSharp,
  },
  "sharp-duotone": {
    "light": VolleyballIconLightSharpDuotone,
    "regular": VolleyballIconRegularSharpDuotone,
    "solid": VolleyballIconSolidSharpDuotone,
    "thin": VolleyballIconThinSharpDuotone,
  },
};

export const VolleyballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
