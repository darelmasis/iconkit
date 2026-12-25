import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GolfBallIconLight as GolfBallIconLightClassic, GolfBallIconRegular as GolfBallIconRegularClassic, GolfBallIconSolid as GolfBallIconSolidClassic, GolfBallIconThin as GolfBallIconThinClassic } from "../static/classic/g.js";
import { GolfBallIconDefault as GolfBallIconDefaultDuotone, GolfBallIconLight as GolfBallIconLightDuotone, GolfBallIconRegular as GolfBallIconRegularDuotone, GolfBallIconThin as GolfBallIconThinDuotone } from "../static/duotone/g.js";
import { GolfBallIconLight as GolfBallIconLightSharp, GolfBallIconRegular as GolfBallIconRegularSharp, GolfBallIconSolid as GolfBallIconSolidSharp, GolfBallIconThin as GolfBallIconThinSharp } from "../static/sharp/g.js";
import { GolfBallIconLight as GolfBallIconLightSharpDuotone, GolfBallIconRegular as GolfBallIconRegularSharpDuotone, GolfBallIconSolid as GolfBallIconSolidSharpDuotone, GolfBallIconThin as GolfBallIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GolfBallIconLightClassic,
    "regular": GolfBallIconRegularClassic,
    "solid": GolfBallIconSolidClassic,
    "thin": GolfBallIconThinClassic,
  },
  "duotone": {
    "default": GolfBallIconDefaultDuotone,
    "light": GolfBallIconLightDuotone,
    "regular": GolfBallIconRegularDuotone,
    "thin": GolfBallIconThinDuotone,
  },
  "sharp": {
    "light": GolfBallIconLightSharp,
    "regular": GolfBallIconRegularSharp,
    "solid": GolfBallIconSolidSharp,
    "thin": GolfBallIconThinSharp,
  },
  "sharp-duotone": {
    "light": GolfBallIconLightSharpDuotone,
    "regular": GolfBallIconRegularSharpDuotone,
    "solid": GolfBallIconSolidSharpDuotone,
    "thin": GolfBallIconThinSharpDuotone,
  },
};

export const GolfBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
