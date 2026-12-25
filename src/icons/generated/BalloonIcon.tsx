import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BalloonIconLight as BalloonIconLightClassic, BalloonIconRegular as BalloonIconRegularClassic, BalloonIconSolid as BalloonIconSolidClassic, BalloonIconThin as BalloonIconThinClassic } from "../static/classic/b.js";
import { BalloonIconDefault as BalloonIconDefaultDuotone, BalloonIconLight as BalloonIconLightDuotone, BalloonIconRegular as BalloonIconRegularDuotone, BalloonIconThin as BalloonIconThinDuotone } from "../static/duotone/b.js";
import { BalloonIconLight as BalloonIconLightSharp, BalloonIconRegular as BalloonIconRegularSharp, BalloonIconSolid as BalloonIconSolidSharp, BalloonIconThin as BalloonIconThinSharp } from "../static/sharp/b.js";
import { BalloonIconLight as BalloonIconLightSharpDuotone, BalloonIconRegular as BalloonIconRegularSharpDuotone, BalloonIconSolid as BalloonIconSolidSharpDuotone, BalloonIconThin as BalloonIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BalloonIconLightClassic,
    "regular": BalloonIconRegularClassic,
    "solid": BalloonIconSolidClassic,
    "thin": BalloonIconThinClassic,
  },
  "duotone": {
    "default": BalloonIconDefaultDuotone,
    "light": BalloonIconLightDuotone,
    "regular": BalloonIconRegularDuotone,
    "thin": BalloonIconThinDuotone,
  },
  "sharp": {
    "light": BalloonIconLightSharp,
    "regular": BalloonIconRegularSharp,
    "solid": BalloonIconSolidSharp,
    "thin": BalloonIconThinSharp,
  },
  "sharp-duotone": {
    "light": BalloonIconLightSharpDuotone,
    "regular": BalloonIconRegularSharpDuotone,
    "solid": BalloonIconSolidSharpDuotone,
    "thin": BalloonIconThinSharpDuotone,
  },
};

export const BalloonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
