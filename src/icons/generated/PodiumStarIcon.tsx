import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PodiumStarIconLight as PodiumStarIconLightClassic, PodiumStarIconRegular as PodiumStarIconRegularClassic, PodiumStarIconSolid as PodiumStarIconSolidClassic, PodiumStarIconThin as PodiumStarIconThinClassic } from "../static/classic/p.js";
import { PodiumStarIconDefault as PodiumStarIconDefaultDuotone, PodiumStarIconLight as PodiumStarIconLightDuotone, PodiumStarIconRegular as PodiumStarIconRegularDuotone, PodiumStarIconThin as PodiumStarIconThinDuotone } from "../static/duotone/p.js";
import { PodiumStarIconLight as PodiumStarIconLightSharp, PodiumStarIconRegular as PodiumStarIconRegularSharp, PodiumStarIconSolid as PodiumStarIconSolidSharp, PodiumStarIconThin as PodiumStarIconThinSharp } from "../static/sharp/p.js";
import { PodiumStarIconLight as PodiumStarIconLightSharpDuotone, PodiumStarIconRegular as PodiumStarIconRegularSharpDuotone, PodiumStarIconSolid as PodiumStarIconSolidSharpDuotone, PodiumStarIconThin as PodiumStarIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PodiumStarIconLightClassic,
    "regular": PodiumStarIconRegularClassic,
    "solid": PodiumStarIconSolidClassic,
    "thin": PodiumStarIconThinClassic,
  },
  "duotone": {
    "default": PodiumStarIconDefaultDuotone,
    "light": PodiumStarIconLightDuotone,
    "regular": PodiumStarIconRegularDuotone,
    "thin": PodiumStarIconThinDuotone,
  },
  "sharp": {
    "light": PodiumStarIconLightSharp,
    "regular": PodiumStarIconRegularSharp,
    "solid": PodiumStarIconSolidSharp,
    "thin": PodiumStarIconThinSharp,
  },
  "sharp-duotone": {
    "light": PodiumStarIconLightSharpDuotone,
    "regular": PodiumStarIconRegularSharpDuotone,
    "solid": PodiumStarIconSolidSharpDuotone,
    "thin": PodiumStarIconThinSharpDuotone,
  },
};

export const PodiumStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
