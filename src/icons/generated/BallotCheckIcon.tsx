import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BallotCheckIconLight as BallotCheckIconLightClassic, BallotCheckIconRegular as BallotCheckIconRegularClassic, BallotCheckIconSolid as BallotCheckIconSolidClassic, BallotCheckIconThin as BallotCheckIconThinClassic } from "../static/classic/b.js";
import { BallotCheckIconDefault as BallotCheckIconDefaultDuotone, BallotCheckIconLight as BallotCheckIconLightDuotone, BallotCheckIconRegular as BallotCheckIconRegularDuotone, BallotCheckIconThin as BallotCheckIconThinDuotone } from "../static/duotone/b.js";
import { BallotCheckIconLight as BallotCheckIconLightSharp, BallotCheckIconRegular as BallotCheckIconRegularSharp, BallotCheckIconSolid as BallotCheckIconSolidSharp, BallotCheckIconThin as BallotCheckIconThinSharp } from "../static/sharp/b.js";
import { BallotCheckIconLight as BallotCheckIconLightSharpDuotone, BallotCheckIconRegular as BallotCheckIconRegularSharpDuotone, BallotCheckIconSolid as BallotCheckIconSolidSharpDuotone, BallotCheckIconThin as BallotCheckIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BallotCheckIconLightClassic,
    "regular": BallotCheckIconRegularClassic,
    "solid": BallotCheckIconSolidClassic,
    "thin": BallotCheckIconThinClassic,
  },
  "duotone": {
    "default": BallotCheckIconDefaultDuotone,
    "light": BallotCheckIconLightDuotone,
    "regular": BallotCheckIconRegularDuotone,
    "thin": BallotCheckIconThinDuotone,
  },
  "sharp": {
    "light": BallotCheckIconLightSharp,
    "regular": BallotCheckIconRegularSharp,
    "solid": BallotCheckIconSolidSharp,
    "thin": BallotCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": BallotCheckIconLightSharpDuotone,
    "regular": BallotCheckIconRegularSharpDuotone,
    "solid": BallotCheckIconSolidSharpDuotone,
    "thin": BallotCheckIconThinSharpDuotone,
  },
};

export const BallotCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
