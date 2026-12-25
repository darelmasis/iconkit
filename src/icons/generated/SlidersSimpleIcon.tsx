import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SlidersSimpleIconLight as SlidersSimpleIconLightClassic, SlidersSimpleIconRegular as SlidersSimpleIconRegularClassic, SlidersSimpleIconSolid as SlidersSimpleIconSolidClassic, SlidersSimpleIconThin as SlidersSimpleIconThinClassic } from "../static/classic/s.js";
import { SlidersSimpleIconDefault as SlidersSimpleIconDefaultDuotone, SlidersSimpleIconLight as SlidersSimpleIconLightDuotone, SlidersSimpleIconRegular as SlidersSimpleIconRegularDuotone, SlidersSimpleIconThin as SlidersSimpleIconThinDuotone } from "../static/duotone/s.js";
import { SlidersSimpleIconLight as SlidersSimpleIconLightSharp, SlidersSimpleIconRegular as SlidersSimpleIconRegularSharp, SlidersSimpleIconSolid as SlidersSimpleIconSolidSharp, SlidersSimpleIconThin as SlidersSimpleIconThinSharp } from "../static/sharp/s.js";
import { SlidersSimpleIconLight as SlidersSimpleIconLightSharpDuotone, SlidersSimpleIconRegular as SlidersSimpleIconRegularSharpDuotone, SlidersSimpleIconSolid as SlidersSimpleIconSolidSharpDuotone, SlidersSimpleIconThin as SlidersSimpleIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SlidersSimpleIconLightClassic,
    "regular": SlidersSimpleIconRegularClassic,
    "solid": SlidersSimpleIconSolidClassic,
    "thin": SlidersSimpleIconThinClassic,
  },
  "duotone": {
    "default": SlidersSimpleIconDefaultDuotone,
    "light": SlidersSimpleIconLightDuotone,
    "regular": SlidersSimpleIconRegularDuotone,
    "thin": SlidersSimpleIconThinDuotone,
  },
  "sharp": {
    "light": SlidersSimpleIconLightSharp,
    "regular": SlidersSimpleIconRegularSharp,
    "solid": SlidersSimpleIconSolidSharp,
    "thin": SlidersSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": SlidersSimpleIconLightSharpDuotone,
    "regular": SlidersSimpleIconRegularSharpDuotone,
    "solid": SlidersSimpleIconSolidSharpDuotone,
    "thin": SlidersSimpleIconThinSharpDuotone,
  },
};

export const SlidersSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
