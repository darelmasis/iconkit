import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DialLowIconLight as DialLowIconLightClassic, DialLowIconRegular as DialLowIconRegularClassic, DialLowIconSolid as DialLowIconSolidClassic, DialLowIconThin as DialLowIconThinClassic } from "../static/classic/d.js";
import { DialLowIconDefault as DialLowIconDefaultDuotone, DialLowIconLight as DialLowIconLightDuotone, DialLowIconRegular as DialLowIconRegularDuotone, DialLowIconThin as DialLowIconThinDuotone } from "../static/duotone/d.js";
import { DialLowIconLight as DialLowIconLightSharp, DialLowIconRegular as DialLowIconRegularSharp, DialLowIconSolid as DialLowIconSolidSharp, DialLowIconThin as DialLowIconThinSharp } from "../static/sharp/d.js";
import { DialLowIconLight as DialLowIconLightSharpDuotone, DialLowIconRegular as DialLowIconRegularSharpDuotone, DialLowIconSolid as DialLowIconSolidSharpDuotone, DialLowIconThin as DialLowIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DialLowIconLightClassic,
    "regular": DialLowIconRegularClassic,
    "solid": DialLowIconSolidClassic,
    "thin": DialLowIconThinClassic,
  },
  "duotone": {
    "default": DialLowIconDefaultDuotone,
    "light": DialLowIconLightDuotone,
    "regular": DialLowIconRegularDuotone,
    "thin": DialLowIconThinDuotone,
  },
  "sharp": {
    "light": DialLowIconLightSharp,
    "regular": DialLowIconRegularSharp,
    "solid": DialLowIconSolidSharp,
    "thin": DialLowIconThinSharp,
  },
  "sharp-duotone": {
    "light": DialLowIconLightSharpDuotone,
    "regular": DialLowIconRegularSharpDuotone,
    "solid": DialLowIconSolidSharpDuotone,
    "thin": DialLowIconThinSharpDuotone,
  },
};

export const DialLowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
