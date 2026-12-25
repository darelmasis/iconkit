import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RankingStarIconLight as RankingStarIconLightClassic, RankingStarIconRegular as RankingStarIconRegularClassic, RankingStarIconSolid as RankingStarIconSolidClassic, RankingStarIconThin as RankingStarIconThinClassic } from "../static/classic/r.js";
import { RankingStarIconDefault as RankingStarIconDefaultDuotone, RankingStarIconLight as RankingStarIconLightDuotone, RankingStarIconRegular as RankingStarIconRegularDuotone, RankingStarIconThin as RankingStarIconThinDuotone } from "../static/duotone/r.js";
import { RankingStarIconLight as RankingStarIconLightSharp, RankingStarIconRegular as RankingStarIconRegularSharp, RankingStarIconSolid as RankingStarIconSolidSharp, RankingStarIconThin as RankingStarIconThinSharp } from "../static/sharp/r.js";
import { RankingStarIconLight as RankingStarIconLightSharpDuotone, RankingStarIconRegular as RankingStarIconRegularSharpDuotone, RankingStarIconSolid as RankingStarIconSolidSharpDuotone, RankingStarIconThin as RankingStarIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RankingStarIconLightClassic,
    "regular": RankingStarIconRegularClassic,
    "solid": RankingStarIconSolidClassic,
    "thin": RankingStarIconThinClassic,
  },
  "duotone": {
    "default": RankingStarIconDefaultDuotone,
    "light": RankingStarIconLightDuotone,
    "regular": RankingStarIconRegularDuotone,
    "thin": RankingStarIconThinDuotone,
  },
  "sharp": {
    "light": RankingStarIconLightSharp,
    "regular": RankingStarIconRegularSharp,
    "solid": RankingStarIconSolidSharp,
    "thin": RankingStarIconThinSharp,
  },
  "sharp-duotone": {
    "light": RankingStarIconLightSharpDuotone,
    "regular": RankingStarIconRegularSharpDuotone,
    "solid": RankingStarIconSolidSharpDuotone,
    "thin": RankingStarIconThinSharpDuotone,
  },
};

export const RankingStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
