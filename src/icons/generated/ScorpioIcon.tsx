import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScorpioIconLight as ScorpioIconLightClassic, ScorpioIconRegular as ScorpioIconRegularClassic, ScorpioIconSolid as ScorpioIconSolidClassic, ScorpioIconThin as ScorpioIconThinClassic } from "../static/classic/s.js";
import { ScorpioIconLight as ScorpioIconLightDuotone, ScorpioIconRegular as ScorpioIconRegularDuotone, ScorpioIconThin as ScorpioIconThinDuotone } from "../static/duotone/s.js";
import { ScorpioIconLight as ScorpioIconLightSharp, ScorpioIconRegular as ScorpioIconRegularSharp, ScorpioIconSolid as ScorpioIconSolidSharp, ScorpioIconThin as ScorpioIconThinSharp } from "../static/sharp/s.js";
import { ScorpioIconLight as ScorpioIconLightSharpDuotone, ScorpioIconRegular as ScorpioIconRegularSharpDuotone, ScorpioIconThin as ScorpioIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScorpioIconLightClassic,
    "regular": ScorpioIconRegularClassic,
    "solid": ScorpioIconSolidClassic,
    "thin": ScorpioIconThinClassic,
  },
  "duotone": {
    "light": ScorpioIconLightDuotone,
    "regular": ScorpioIconRegularDuotone,
    "thin": ScorpioIconThinDuotone,
  },
  "sharp": {
    "light": ScorpioIconLightSharp,
    "regular": ScorpioIconRegularSharp,
    "solid": ScorpioIconSolidSharp,
    "thin": ScorpioIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScorpioIconLightSharpDuotone,
    "regular": ScorpioIconRegularSharpDuotone,
    "thin": ScorpioIconThinSharpDuotone,
  },
};

export const ScorpioIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
