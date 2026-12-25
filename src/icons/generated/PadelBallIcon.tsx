import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PadelBallIconLight as PadelBallIconLightClassic, PadelBallIconRegular as PadelBallIconRegularClassic, PadelBallIconSolid as PadelBallIconSolidClassic, PadelBallIconThin as PadelBallIconThinClassic } from "../static/classic/p.js";
import { PadelBallIconDefault as PadelBallIconDefaultDuotone, PadelBallIconLight as PadelBallIconLightDuotone, PadelBallIconRegular as PadelBallIconRegularDuotone, PadelBallIconThin as PadelBallIconThinDuotone } from "../static/duotone/p.js";
import { PadelBallIconLight as PadelBallIconLightSharp, PadelBallIconRegular as PadelBallIconRegularSharp, PadelBallIconSolid as PadelBallIconSolidSharp, PadelBallIconThin as PadelBallIconThinSharp } from "../static/sharp/p.js";
import { PadelBallIconLight as PadelBallIconLightSharpDuotone, PadelBallIconRegular as PadelBallIconRegularSharpDuotone, PadelBallIconSolid as PadelBallIconSolidSharpDuotone, PadelBallIconThin as PadelBallIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PadelBallIconLightClassic,
    "regular": PadelBallIconRegularClassic,
    "solid": PadelBallIconSolidClassic,
    "thin": PadelBallIconThinClassic,
  },
  "duotone": {
    "default": PadelBallIconDefaultDuotone,
    "light": PadelBallIconLightDuotone,
    "regular": PadelBallIconRegularDuotone,
    "thin": PadelBallIconThinDuotone,
  },
  "sharp": {
    "light": PadelBallIconLightSharp,
    "regular": PadelBallIconRegularSharp,
    "solid": PadelBallIconSolidSharp,
    "thin": PadelBallIconThinSharp,
  },
  "sharp-duotone": {
    "light": PadelBallIconLightSharpDuotone,
    "regular": PadelBallIconRegularSharpDuotone,
    "solid": PadelBallIconSolidSharpDuotone,
    "thin": PadelBallIconThinSharpDuotone,
  },
};

export const PadelBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
