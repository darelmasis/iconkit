import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SliderCircleIconLight as SliderCircleIconLightClassic, SliderCircleIconRegular as SliderCircleIconRegularClassic, SliderCircleIconSolid as SliderCircleIconSolidClassic, SliderCircleIconThin as SliderCircleIconThinClassic } from "../static/classic/s.js";
import { SliderCircleIconDefault as SliderCircleIconDefaultDuotone, SliderCircleIconLight as SliderCircleIconLightDuotone, SliderCircleIconRegular as SliderCircleIconRegularDuotone, SliderCircleIconThin as SliderCircleIconThinDuotone } from "../static/duotone/s.js";
import { SliderCircleIconLight as SliderCircleIconLightSharp, SliderCircleIconRegular as SliderCircleIconRegularSharp, SliderCircleIconSolid as SliderCircleIconSolidSharp, SliderCircleIconThin as SliderCircleIconThinSharp } from "../static/sharp/s.js";
import { SliderCircleIconLight as SliderCircleIconLightSharpDuotone, SliderCircleIconRegular as SliderCircleIconRegularSharpDuotone, SliderCircleIconSolid as SliderCircleIconSolidSharpDuotone, SliderCircleIconThin as SliderCircleIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SliderCircleIconLightClassic,
    "regular": SliderCircleIconRegularClassic,
    "solid": SliderCircleIconSolidClassic,
    "thin": SliderCircleIconThinClassic,
  },
  "duotone": {
    "default": SliderCircleIconDefaultDuotone,
    "light": SliderCircleIconLightDuotone,
    "regular": SliderCircleIconRegularDuotone,
    "thin": SliderCircleIconThinDuotone,
  },
  "sharp": {
    "light": SliderCircleIconLightSharp,
    "regular": SliderCircleIconRegularSharp,
    "solid": SliderCircleIconSolidSharp,
    "thin": SliderCircleIconThinSharp,
  },
  "sharp-duotone": {
    "light": SliderCircleIconLightSharpDuotone,
    "regular": SliderCircleIconRegularSharpDuotone,
    "solid": SliderCircleIconSolidSharpDuotone,
    "thin": SliderCircleIconThinSharpDuotone,
  },
};

export const SliderCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
