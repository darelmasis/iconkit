import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BandAidIconLight as BandAidIconLightClassic, BandAidIconRegular as BandAidIconRegularClassic, BandAidIconSolid as BandAidIconSolidClassic, BandAidIconThin as BandAidIconThinClassic } from "../static/classic/b.js";
import { BandAidIconDefault as BandAidIconDefaultDuotone, BandAidIconLight as BandAidIconLightDuotone, BandAidIconRegular as BandAidIconRegularDuotone, BandAidIconThin as BandAidIconThinDuotone } from "../static/duotone/b.js";
import { BandAidIconLight as BandAidIconLightSharp, BandAidIconRegular as BandAidIconRegularSharp, BandAidIconSolid as BandAidIconSolidSharp, BandAidIconThin as BandAidIconThinSharp } from "../static/sharp/b.js";
import { BandAidIconLight as BandAidIconLightSharpDuotone, BandAidIconRegular as BandAidIconRegularSharpDuotone, BandAidIconSolid as BandAidIconSolidSharpDuotone, BandAidIconThin as BandAidIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BandAidIconLightClassic,
    "regular": BandAidIconRegularClassic,
    "solid": BandAidIconSolidClassic,
    "thin": BandAidIconThinClassic,
  },
  "duotone": {
    "default": BandAidIconDefaultDuotone,
    "light": BandAidIconLightDuotone,
    "regular": BandAidIconRegularDuotone,
    "thin": BandAidIconThinDuotone,
  },
  "sharp": {
    "light": BandAidIconLightSharp,
    "regular": BandAidIconRegularSharp,
    "solid": BandAidIconSolidSharp,
    "thin": BandAidIconThinSharp,
  },
  "sharp-duotone": {
    "light": BandAidIconLightSharpDuotone,
    "regular": BandAidIconRegularSharpDuotone,
    "solid": BandAidIconSolidSharpDuotone,
    "thin": BandAidIconThinSharpDuotone,
  },
};

export const BandAidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
