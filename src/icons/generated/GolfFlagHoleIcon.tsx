import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GolfFlagHoleIconLight as GolfFlagHoleIconLightClassic, GolfFlagHoleIconRegular as GolfFlagHoleIconRegularClassic, GolfFlagHoleIconSolid as GolfFlagHoleIconSolidClassic, GolfFlagHoleIconThin as GolfFlagHoleIconThinClassic } from "../static/classic/g.js";
import { GolfFlagHoleIconDefault as GolfFlagHoleIconDefaultDuotone, GolfFlagHoleIconLight as GolfFlagHoleIconLightDuotone, GolfFlagHoleIconRegular as GolfFlagHoleIconRegularDuotone, GolfFlagHoleIconThin as GolfFlagHoleIconThinDuotone } from "../static/duotone/g.js";
import { GolfFlagHoleIconLight as GolfFlagHoleIconLightSharp, GolfFlagHoleIconRegular as GolfFlagHoleIconRegularSharp, GolfFlagHoleIconSolid as GolfFlagHoleIconSolidSharp, GolfFlagHoleIconThin as GolfFlagHoleIconThinSharp } from "../static/sharp/g.js";
import { GolfFlagHoleIconLight as GolfFlagHoleIconLightSharpDuotone, GolfFlagHoleIconRegular as GolfFlagHoleIconRegularSharpDuotone, GolfFlagHoleIconSolid as GolfFlagHoleIconSolidSharpDuotone, GolfFlagHoleIconThin as GolfFlagHoleIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GolfFlagHoleIconLightClassic,
    "regular": GolfFlagHoleIconRegularClassic,
    "solid": GolfFlagHoleIconSolidClassic,
    "thin": GolfFlagHoleIconThinClassic,
  },
  "duotone": {
    "default": GolfFlagHoleIconDefaultDuotone,
    "light": GolfFlagHoleIconLightDuotone,
    "regular": GolfFlagHoleIconRegularDuotone,
    "thin": GolfFlagHoleIconThinDuotone,
  },
  "sharp": {
    "light": GolfFlagHoleIconLightSharp,
    "regular": GolfFlagHoleIconRegularSharp,
    "solid": GolfFlagHoleIconSolidSharp,
    "thin": GolfFlagHoleIconThinSharp,
  },
  "sharp-duotone": {
    "light": GolfFlagHoleIconLightSharpDuotone,
    "regular": GolfFlagHoleIconRegularSharpDuotone,
    "solid": GolfFlagHoleIconSolidSharpDuotone,
    "thin": GolfFlagHoleIconThinSharpDuotone,
  },
};

export const GolfFlagHoleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
