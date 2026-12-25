import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlobeSnowIconLight as GlobeSnowIconLightClassic, GlobeSnowIconRegular as GlobeSnowIconRegularClassic, GlobeSnowIconSolid as GlobeSnowIconSolidClassic, GlobeSnowIconThin as GlobeSnowIconThinClassic } from "../static/classic/g.js";
import { GlobeSnowIconDefault as GlobeSnowIconDefaultDuotone, GlobeSnowIconLight as GlobeSnowIconLightDuotone, GlobeSnowIconRegular as GlobeSnowIconRegularDuotone, GlobeSnowIconThin as GlobeSnowIconThinDuotone } from "../static/duotone/g.js";
import { GlobeSnowIconLight as GlobeSnowIconLightSharp, GlobeSnowIconRegular as GlobeSnowIconRegularSharp, GlobeSnowIconSolid as GlobeSnowIconSolidSharp, GlobeSnowIconThin as GlobeSnowIconThinSharp } from "../static/sharp/g.js";
import { GlobeSnowIconLight as GlobeSnowIconLightSharpDuotone, GlobeSnowIconRegular as GlobeSnowIconRegularSharpDuotone, GlobeSnowIconSolid as GlobeSnowIconSolidSharpDuotone, GlobeSnowIconThin as GlobeSnowIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlobeSnowIconLightClassic,
    "regular": GlobeSnowIconRegularClassic,
    "solid": GlobeSnowIconSolidClassic,
    "thin": GlobeSnowIconThinClassic,
  },
  "duotone": {
    "default": GlobeSnowIconDefaultDuotone,
    "light": GlobeSnowIconLightDuotone,
    "regular": GlobeSnowIconRegularDuotone,
    "thin": GlobeSnowIconThinDuotone,
  },
  "sharp": {
    "light": GlobeSnowIconLightSharp,
    "regular": GlobeSnowIconRegularSharp,
    "solid": GlobeSnowIconSolidSharp,
    "thin": GlobeSnowIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlobeSnowIconLightSharpDuotone,
    "regular": GlobeSnowIconRegularSharpDuotone,
    "solid": GlobeSnowIconSolidSharpDuotone,
    "thin": GlobeSnowIconThinSharpDuotone,
  },
};

export const GlobeSnowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
