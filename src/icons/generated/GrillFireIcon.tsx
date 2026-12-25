import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GrillFireIconLight as GrillFireIconLightClassic, GrillFireIconRegular as GrillFireIconRegularClassic, GrillFireIconSolid as GrillFireIconSolidClassic, GrillFireIconThin as GrillFireIconThinClassic } from "../static/classic/g.js";
import { GrillFireIconDefault as GrillFireIconDefaultDuotone, GrillFireIconLight as GrillFireIconLightDuotone, GrillFireIconRegular as GrillFireIconRegularDuotone, GrillFireIconThin as GrillFireIconThinDuotone } from "../static/duotone/g.js";
import { GrillFireIconLight as GrillFireIconLightSharp, GrillFireIconRegular as GrillFireIconRegularSharp, GrillFireIconSolid as GrillFireIconSolidSharp, GrillFireIconThin as GrillFireIconThinSharp } from "../static/sharp/g.js";
import { GrillFireIconLight as GrillFireIconLightSharpDuotone, GrillFireIconRegular as GrillFireIconRegularSharpDuotone, GrillFireIconSolid as GrillFireIconSolidSharpDuotone, GrillFireIconThin as GrillFireIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GrillFireIconLightClassic,
    "regular": GrillFireIconRegularClassic,
    "solid": GrillFireIconSolidClassic,
    "thin": GrillFireIconThinClassic,
  },
  "duotone": {
    "default": GrillFireIconDefaultDuotone,
    "light": GrillFireIconLightDuotone,
    "regular": GrillFireIconRegularDuotone,
    "thin": GrillFireIconThinDuotone,
  },
  "sharp": {
    "light": GrillFireIconLightSharp,
    "regular": GrillFireIconRegularSharp,
    "solid": GrillFireIconSolidSharp,
    "thin": GrillFireIconThinSharp,
  },
  "sharp-duotone": {
    "light": GrillFireIconLightSharpDuotone,
    "regular": GrillFireIconRegularSharpDuotone,
    "solid": GrillFireIconSolidSharpDuotone,
    "thin": GrillFireIconThinSharpDuotone,
  },
};

export const GrillFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
