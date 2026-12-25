import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BallotIconLight as BallotIconLightClassic, BallotIconRegular as BallotIconRegularClassic, BallotIconSolid as BallotIconSolidClassic, BallotIconThin as BallotIconThinClassic } from "../static/classic/b.js";
import { BallotIconDefault as BallotIconDefaultDuotone, BallotIconLight as BallotIconLightDuotone, BallotIconRegular as BallotIconRegularDuotone, BallotIconThin as BallotIconThinDuotone } from "../static/duotone/b.js";
import { BallotIconLight as BallotIconLightSharp, BallotIconRegular as BallotIconRegularSharp, BallotIconSolid as BallotIconSolidSharp, BallotIconThin as BallotIconThinSharp } from "../static/sharp/b.js";
import { BallotIconLight as BallotIconLightSharpDuotone, BallotIconRegular as BallotIconRegularSharpDuotone, BallotIconSolid as BallotIconSolidSharpDuotone, BallotIconThin as BallotIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BallotIconLightClassic,
    "regular": BallotIconRegularClassic,
    "solid": BallotIconSolidClassic,
    "thin": BallotIconThinClassic,
  },
  "duotone": {
    "default": BallotIconDefaultDuotone,
    "light": BallotIconLightDuotone,
    "regular": BallotIconRegularDuotone,
    "thin": BallotIconThinDuotone,
  },
  "sharp": {
    "light": BallotIconLightSharp,
    "regular": BallotIconRegularSharp,
    "solid": BallotIconSolidSharp,
    "thin": BallotIconThinSharp,
  },
  "sharp-duotone": {
    "light": BallotIconLightSharpDuotone,
    "regular": BallotIconRegularSharpDuotone,
    "solid": BallotIconSolidSharpDuotone,
    "thin": BallotIconThinSharpDuotone,
  },
};

export const BallotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
