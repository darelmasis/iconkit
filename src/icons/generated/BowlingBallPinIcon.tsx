import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BowlingBallPinIconLight as BowlingBallPinIconLightClassic, BowlingBallPinIconRegular as BowlingBallPinIconRegularClassic, BowlingBallPinIconSolid as BowlingBallPinIconSolidClassic, BowlingBallPinIconThin as BowlingBallPinIconThinClassic } from "../static/classic/b.js";
import { BowlingBallPinIconDefault as BowlingBallPinIconDefaultDuotone, BowlingBallPinIconLight as BowlingBallPinIconLightDuotone, BowlingBallPinIconRegular as BowlingBallPinIconRegularDuotone, BowlingBallPinIconThin as BowlingBallPinIconThinDuotone } from "../static/duotone/b.js";
import { BowlingBallPinIconLight as BowlingBallPinIconLightSharp, BowlingBallPinIconRegular as BowlingBallPinIconRegularSharp, BowlingBallPinIconSolid as BowlingBallPinIconSolidSharp, BowlingBallPinIconThin as BowlingBallPinIconThinSharp } from "../static/sharp/b.js";
import { BowlingBallPinIconLight as BowlingBallPinIconLightSharpDuotone, BowlingBallPinIconRegular as BowlingBallPinIconRegularSharpDuotone, BowlingBallPinIconSolid as BowlingBallPinIconSolidSharpDuotone, BowlingBallPinIconThin as BowlingBallPinIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BowlingBallPinIconLightClassic,
    "regular": BowlingBallPinIconRegularClassic,
    "solid": BowlingBallPinIconSolidClassic,
    "thin": BowlingBallPinIconThinClassic,
  },
  "duotone": {
    "default": BowlingBallPinIconDefaultDuotone,
    "light": BowlingBallPinIconLightDuotone,
    "regular": BowlingBallPinIconRegularDuotone,
    "thin": BowlingBallPinIconThinDuotone,
  },
  "sharp": {
    "light": BowlingBallPinIconLightSharp,
    "regular": BowlingBallPinIconRegularSharp,
    "solid": BowlingBallPinIconSolidSharp,
    "thin": BowlingBallPinIconThinSharp,
  },
  "sharp-duotone": {
    "light": BowlingBallPinIconLightSharpDuotone,
    "regular": BowlingBallPinIconRegularSharpDuotone,
    "solid": BowlingBallPinIconSolidSharpDuotone,
    "thin": BowlingBallPinIconThinSharpDuotone,
  },
};

export const BowlingBallPinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
