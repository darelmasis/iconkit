import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PodcastIconLight as PodcastIconLightClassic, PodcastIconRegular as PodcastIconRegularClassic, PodcastIconSolid as PodcastIconSolidClassic, PodcastIconThin as PodcastIconThinClassic } from "../static/classic/p.js";
import { PodcastIconDefault as PodcastIconDefaultDuotone, PodcastIconLight as PodcastIconLightDuotone, PodcastIconRegular as PodcastIconRegularDuotone, PodcastIconThin as PodcastIconThinDuotone } from "../static/duotone/p.js";
import { PodcastIconLight as PodcastIconLightSharp, PodcastIconRegular as PodcastIconRegularSharp, PodcastIconSolid as PodcastIconSolidSharp, PodcastIconThin as PodcastIconThinSharp } from "../static/sharp/p.js";
import { PodcastIconLight as PodcastIconLightSharpDuotone, PodcastIconRegular as PodcastIconRegularSharpDuotone, PodcastIconSolid as PodcastIconSolidSharpDuotone, PodcastIconThin as PodcastIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PodcastIconLightClassic,
    "regular": PodcastIconRegularClassic,
    "solid": PodcastIconSolidClassic,
    "thin": PodcastIconThinClassic,
  },
  "duotone": {
    "default": PodcastIconDefaultDuotone,
    "light": PodcastIconLightDuotone,
    "regular": PodcastIconRegularDuotone,
    "thin": PodcastIconThinDuotone,
  },
  "sharp": {
    "light": PodcastIconLightSharp,
    "regular": PodcastIconRegularSharp,
    "solid": PodcastIconSolidSharp,
    "thin": PodcastIconThinSharp,
  },
  "sharp-duotone": {
    "light": PodcastIconLightSharpDuotone,
    "regular": PodcastIconRegularSharpDuotone,
    "solid": PodcastIconSolidSharpDuotone,
    "thin": PodcastIconThinSharpDuotone,
  },
};

export const PodcastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
