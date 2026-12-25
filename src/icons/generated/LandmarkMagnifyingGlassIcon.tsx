import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LandmarkMagnifyingGlassIconLight as LandmarkMagnifyingGlassIconLightClassic, LandmarkMagnifyingGlassIconRegular as LandmarkMagnifyingGlassIconRegularClassic, LandmarkMagnifyingGlassIconSolid as LandmarkMagnifyingGlassIconSolidClassic, LandmarkMagnifyingGlassIconThin as LandmarkMagnifyingGlassIconThinClassic } from "../static/classic/l.js";
import { LandmarkMagnifyingGlassIconDefault as LandmarkMagnifyingGlassIconDefaultDuotone, LandmarkMagnifyingGlassIconLight as LandmarkMagnifyingGlassIconLightDuotone, LandmarkMagnifyingGlassIconRegular as LandmarkMagnifyingGlassIconRegularDuotone, LandmarkMagnifyingGlassIconThin as LandmarkMagnifyingGlassIconThinDuotone } from "../static/duotone/l.js";
import { LandmarkMagnifyingGlassIconLight as LandmarkMagnifyingGlassIconLightSharp, LandmarkMagnifyingGlassIconRegular as LandmarkMagnifyingGlassIconRegularSharp, LandmarkMagnifyingGlassIconSolid as LandmarkMagnifyingGlassIconSolidSharp, LandmarkMagnifyingGlassIconThin as LandmarkMagnifyingGlassIconThinSharp } from "../static/sharp/l.js";
import { LandmarkMagnifyingGlassIconLight as LandmarkMagnifyingGlassIconLightSharpDuotone, LandmarkMagnifyingGlassIconRegular as LandmarkMagnifyingGlassIconRegularSharpDuotone, LandmarkMagnifyingGlassIconSolid as LandmarkMagnifyingGlassIconSolidSharpDuotone, LandmarkMagnifyingGlassIconThin as LandmarkMagnifyingGlassIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LandmarkMagnifyingGlassIconLightClassic,
    "regular": LandmarkMagnifyingGlassIconRegularClassic,
    "solid": LandmarkMagnifyingGlassIconSolidClassic,
    "thin": LandmarkMagnifyingGlassIconThinClassic,
  },
  "duotone": {
    "default": LandmarkMagnifyingGlassIconDefaultDuotone,
    "light": LandmarkMagnifyingGlassIconLightDuotone,
    "regular": LandmarkMagnifyingGlassIconRegularDuotone,
    "thin": LandmarkMagnifyingGlassIconThinDuotone,
  },
  "sharp": {
    "light": LandmarkMagnifyingGlassIconLightSharp,
    "regular": LandmarkMagnifyingGlassIconRegularSharp,
    "solid": LandmarkMagnifyingGlassIconSolidSharp,
    "thin": LandmarkMagnifyingGlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": LandmarkMagnifyingGlassIconLightSharpDuotone,
    "regular": LandmarkMagnifyingGlassIconRegularSharpDuotone,
    "solid": LandmarkMagnifyingGlassIconSolidSharpDuotone,
    "thin": LandmarkMagnifyingGlassIconThinSharpDuotone,
  },
};

export const LandmarkMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
