import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BallPileIconLight as BallPileIconLightClassic, BallPileIconRegular as BallPileIconRegularClassic, BallPileIconSolid as BallPileIconSolidClassic, BallPileIconThin as BallPileIconThinClassic } from "../static/classic/b.js";
import { BallPileIconDefault as BallPileIconDefaultDuotone, BallPileIconLight as BallPileIconLightDuotone, BallPileIconRegular as BallPileIconRegularDuotone, BallPileIconThin as BallPileIconThinDuotone } from "../static/duotone/b.js";
import { BallPileIconLight as BallPileIconLightSharp, BallPileIconRegular as BallPileIconRegularSharp, BallPileIconSolid as BallPileIconSolidSharp, BallPileIconThin as BallPileIconThinSharp } from "../static/sharp/b.js";
import { BallPileIconLight as BallPileIconLightSharpDuotone, BallPileIconRegular as BallPileIconRegularSharpDuotone, BallPileIconSolid as BallPileIconSolidSharpDuotone, BallPileIconThin as BallPileIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BallPileIconLightClassic,
    "regular": BallPileIconRegularClassic,
    "solid": BallPileIconSolidClassic,
    "thin": BallPileIconThinClassic,
  },
  "duotone": {
    "default": BallPileIconDefaultDuotone,
    "light": BallPileIconLightDuotone,
    "regular": BallPileIconRegularDuotone,
    "thin": BallPileIconThinDuotone,
  },
  "sharp": {
    "light": BallPileIconLightSharp,
    "regular": BallPileIconRegularSharp,
    "solid": BallPileIconSolidSharp,
    "thin": BallPileIconThinSharp,
  },
  "sharp-duotone": {
    "light": BallPileIconLightSharpDuotone,
    "regular": BallPileIconRegularSharpDuotone,
    "solid": BallPileIconSolidSharpDuotone,
    "thin": BallPileIconThinSharpDuotone,
  },
};

export const BallPileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
