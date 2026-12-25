import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GrillIconLight as GrillIconLightClassic, GrillIconRegular as GrillIconRegularClassic, GrillIconSolid as GrillIconSolidClassic, GrillIconThin as GrillIconThinClassic } from "../static/classic/g.js";
import { GrillIconDefault as GrillIconDefaultDuotone, GrillIconLight as GrillIconLightDuotone, GrillIconRegular as GrillIconRegularDuotone, GrillIconThin as GrillIconThinDuotone } from "../static/duotone/g.js";
import { GrillIconLight as GrillIconLightSharp, GrillIconRegular as GrillIconRegularSharp, GrillIconSolid as GrillIconSolidSharp, GrillIconThin as GrillIconThinSharp } from "../static/sharp/g.js";
import { GrillIconLight as GrillIconLightSharpDuotone, GrillIconRegular as GrillIconRegularSharpDuotone, GrillIconSolid as GrillIconSolidSharpDuotone, GrillIconThin as GrillIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GrillIconLightClassic,
    "regular": GrillIconRegularClassic,
    "solid": GrillIconSolidClassic,
    "thin": GrillIconThinClassic,
  },
  "duotone": {
    "default": GrillIconDefaultDuotone,
    "light": GrillIconLightDuotone,
    "regular": GrillIconRegularDuotone,
    "thin": GrillIconThinDuotone,
  },
  "sharp": {
    "light": GrillIconLightSharp,
    "regular": GrillIconRegularSharp,
    "solid": GrillIconSolidSharp,
    "thin": GrillIconThinSharp,
  },
  "sharp-duotone": {
    "light": GrillIconLightSharpDuotone,
    "regular": GrillIconRegularSharpDuotone,
    "solid": GrillIconSolidSharpDuotone,
    "thin": GrillIconThinSharpDuotone,
  },
};

export const GrillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
