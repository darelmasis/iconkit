import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LandmarkFlagIconLight as LandmarkFlagIconLightClassic, LandmarkFlagIconRegular as LandmarkFlagIconRegularClassic, LandmarkFlagIconSolid as LandmarkFlagIconSolidClassic, LandmarkFlagIconThin as LandmarkFlagIconThinClassic } from "../static/classic/l.js";
import { LandmarkFlagIconDefault as LandmarkFlagIconDefaultDuotone, LandmarkFlagIconLight as LandmarkFlagIconLightDuotone, LandmarkFlagIconRegular as LandmarkFlagIconRegularDuotone, LandmarkFlagIconThin as LandmarkFlagIconThinDuotone } from "../static/duotone/l.js";
import { LandmarkFlagIconLight as LandmarkFlagIconLightSharp, LandmarkFlagIconRegular as LandmarkFlagIconRegularSharp, LandmarkFlagIconSolid as LandmarkFlagIconSolidSharp, LandmarkFlagIconThin as LandmarkFlagIconThinSharp } from "../static/sharp/l.js";
import { LandmarkFlagIconLight as LandmarkFlagIconLightSharpDuotone, LandmarkFlagIconRegular as LandmarkFlagIconRegularSharpDuotone, LandmarkFlagIconSolid as LandmarkFlagIconSolidSharpDuotone, LandmarkFlagIconThin as LandmarkFlagIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LandmarkFlagIconLightClassic,
    "regular": LandmarkFlagIconRegularClassic,
    "solid": LandmarkFlagIconSolidClassic,
    "thin": LandmarkFlagIconThinClassic,
  },
  "duotone": {
    "default": LandmarkFlagIconDefaultDuotone,
    "light": LandmarkFlagIconLightDuotone,
    "regular": LandmarkFlagIconRegularDuotone,
    "thin": LandmarkFlagIconThinDuotone,
  },
  "sharp": {
    "light": LandmarkFlagIconLightSharp,
    "regular": LandmarkFlagIconRegularSharp,
    "solid": LandmarkFlagIconSolidSharp,
    "thin": LandmarkFlagIconThinSharp,
  },
  "sharp-duotone": {
    "light": LandmarkFlagIconLightSharpDuotone,
    "regular": LandmarkFlagIconRegularSharpDuotone,
    "solid": LandmarkFlagIconSolidSharpDuotone,
    "thin": LandmarkFlagIconThinSharpDuotone,
  },
};

export const LandmarkFlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
