import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BowlingPinsIconLight as BowlingPinsIconLightClassic, BowlingPinsIconRegular as BowlingPinsIconRegularClassic, BowlingPinsIconSolid as BowlingPinsIconSolidClassic, BowlingPinsIconThin as BowlingPinsIconThinClassic } from "../static/classic/b.js";
import { BowlingPinsIconDefault as BowlingPinsIconDefaultDuotone, BowlingPinsIconLight as BowlingPinsIconLightDuotone, BowlingPinsIconRegular as BowlingPinsIconRegularDuotone, BowlingPinsIconThin as BowlingPinsIconThinDuotone } from "../static/duotone/b.js";
import { BowlingPinsIconLight as BowlingPinsIconLightSharp, BowlingPinsIconRegular as BowlingPinsIconRegularSharp, BowlingPinsIconSolid as BowlingPinsIconSolidSharp, BowlingPinsIconThin as BowlingPinsIconThinSharp } from "../static/sharp/b.js";
import { BowlingPinsIconLight as BowlingPinsIconLightSharpDuotone, BowlingPinsIconRegular as BowlingPinsIconRegularSharpDuotone, BowlingPinsIconSolid as BowlingPinsIconSolidSharpDuotone, BowlingPinsIconThin as BowlingPinsIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BowlingPinsIconLightClassic,
    "regular": BowlingPinsIconRegularClassic,
    "solid": BowlingPinsIconSolidClassic,
    "thin": BowlingPinsIconThinClassic,
  },
  "duotone": {
    "default": BowlingPinsIconDefaultDuotone,
    "light": BowlingPinsIconLightDuotone,
    "regular": BowlingPinsIconRegularDuotone,
    "thin": BowlingPinsIconThinDuotone,
  },
  "sharp": {
    "light": BowlingPinsIconLightSharp,
    "regular": BowlingPinsIconRegularSharp,
    "solid": BowlingPinsIconSolidSharp,
    "thin": BowlingPinsIconThinSharp,
  },
  "sharp-duotone": {
    "light": BowlingPinsIconLightSharpDuotone,
    "regular": BowlingPinsIconRegularSharpDuotone,
    "solid": BowlingPinsIconSolidSharpDuotone,
    "thin": BowlingPinsIconThinSharpDuotone,
  },
};

export const BowlingPinsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
