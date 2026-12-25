import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SlidersUpIconLight as SlidersUpIconLightClassic, SlidersUpIconRegular as SlidersUpIconRegularClassic, SlidersUpIconSolid as SlidersUpIconSolidClassic, SlidersUpIconThin as SlidersUpIconThinClassic } from "../static/classic/s.js";
import { SlidersUpIconDefault as SlidersUpIconDefaultDuotone, SlidersUpIconLight as SlidersUpIconLightDuotone, SlidersUpIconRegular as SlidersUpIconRegularDuotone, SlidersUpIconThin as SlidersUpIconThinDuotone } from "../static/duotone/s.js";
import { SlidersUpIconLight as SlidersUpIconLightSharp, SlidersUpIconRegular as SlidersUpIconRegularSharp, SlidersUpIconSolid as SlidersUpIconSolidSharp, SlidersUpIconThin as SlidersUpIconThinSharp } from "../static/sharp/s.js";
import { SlidersUpIconLight as SlidersUpIconLightSharpDuotone, SlidersUpIconRegular as SlidersUpIconRegularSharpDuotone, SlidersUpIconSolid as SlidersUpIconSolidSharpDuotone, SlidersUpIconThin as SlidersUpIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SlidersUpIconLightClassic,
    "regular": SlidersUpIconRegularClassic,
    "solid": SlidersUpIconSolidClassic,
    "thin": SlidersUpIconThinClassic,
  },
  "duotone": {
    "default": SlidersUpIconDefaultDuotone,
    "light": SlidersUpIconLightDuotone,
    "regular": SlidersUpIconRegularDuotone,
    "thin": SlidersUpIconThinDuotone,
  },
  "sharp": {
    "light": SlidersUpIconLightSharp,
    "regular": SlidersUpIconRegularSharp,
    "solid": SlidersUpIconSolidSharp,
    "thin": SlidersUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": SlidersUpIconLightSharpDuotone,
    "regular": SlidersUpIconRegularSharpDuotone,
    "solid": SlidersUpIconSolidSharpDuotone,
    "thin": SlidersUpIconThinSharpDuotone,
  },
};

export const SlidersUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
