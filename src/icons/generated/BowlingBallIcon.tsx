import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BowlingBallIconLight as BowlingBallIconLightClassic, BowlingBallIconRegular as BowlingBallIconRegularClassic, BowlingBallIconSolid as BowlingBallIconSolidClassic, BowlingBallIconThin as BowlingBallIconThinClassic } from "../static/classic/b.js";
import { BowlingBallIconDefault as BowlingBallIconDefaultDuotone, BowlingBallIconLight as BowlingBallIconLightDuotone, BowlingBallIconRegular as BowlingBallIconRegularDuotone, BowlingBallIconThin as BowlingBallIconThinDuotone } from "../static/duotone/b.js";
import { BowlingBallIconLight as BowlingBallIconLightSharp, BowlingBallIconRegular as BowlingBallIconRegularSharp, BowlingBallIconSolid as BowlingBallIconSolidSharp, BowlingBallIconThin as BowlingBallIconThinSharp } from "../static/sharp/b.js";
import { BowlingBallIconLight as BowlingBallIconLightSharpDuotone, BowlingBallIconRegular as BowlingBallIconRegularSharpDuotone, BowlingBallIconSolid as BowlingBallIconSolidSharpDuotone, BowlingBallIconThin as BowlingBallIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BowlingBallIconLightClassic,
    "regular": BowlingBallIconRegularClassic,
    "solid": BowlingBallIconSolidClassic,
    "thin": BowlingBallIconThinClassic,
  },
  "duotone": {
    "default": BowlingBallIconDefaultDuotone,
    "light": BowlingBallIconLightDuotone,
    "regular": BowlingBallIconRegularDuotone,
    "thin": BowlingBallIconThinDuotone,
  },
  "sharp": {
    "light": BowlingBallIconLightSharp,
    "regular": BowlingBallIconRegularSharp,
    "solid": BowlingBallIconSolidSharp,
    "thin": BowlingBallIconThinSharp,
  },
  "sharp-duotone": {
    "light": BowlingBallIconLightSharpDuotone,
    "regular": BowlingBallIconRegularSharpDuotone,
    "solid": BowlingBallIconSolidSharpDuotone,
    "thin": BowlingBallIconThinSharpDuotone,
  },
};

export const BowlingBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
