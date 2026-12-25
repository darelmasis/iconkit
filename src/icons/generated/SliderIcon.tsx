import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SliderIconLight as SliderIconLightClassic, SliderIconRegular as SliderIconRegularClassic, SliderIconSolid as SliderIconSolidClassic, SliderIconThin as SliderIconThinClassic } from "../static/classic/s.js";
import { SliderIconDefault as SliderIconDefaultDuotone, SliderIconLight as SliderIconLightDuotone, SliderIconRegular as SliderIconRegularDuotone, SliderIconThin as SliderIconThinDuotone } from "../static/duotone/s.js";
import { SliderIconLight as SliderIconLightSharp, SliderIconRegular as SliderIconRegularSharp, SliderIconSolid as SliderIconSolidSharp, SliderIconThin as SliderIconThinSharp } from "../static/sharp/s.js";
import { SliderIconLight as SliderIconLightSharpDuotone, SliderIconRegular as SliderIconRegularSharpDuotone, SliderIconSolid as SliderIconSolidSharpDuotone, SliderIconThin as SliderIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SliderIconLightClassic,
    "regular": SliderIconRegularClassic,
    "solid": SliderIconSolidClassic,
    "thin": SliderIconThinClassic,
  },
  "duotone": {
    "default": SliderIconDefaultDuotone,
    "light": SliderIconLightDuotone,
    "regular": SliderIconRegularDuotone,
    "thin": SliderIconThinDuotone,
  },
  "sharp": {
    "light": SliderIconLightSharp,
    "regular": SliderIconRegularSharp,
    "solid": SliderIconSolidSharp,
    "thin": SliderIconThinSharp,
  },
  "sharp-duotone": {
    "light": SliderIconLightSharpDuotone,
    "regular": SliderIconRegularSharpDuotone,
    "solid": SliderIconSolidSharpDuotone,
    "thin": SliderIconThinSharpDuotone,
  },
};

export const SliderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
