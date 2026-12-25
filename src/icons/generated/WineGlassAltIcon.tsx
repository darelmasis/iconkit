import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WineGlassAltIconLight as WineGlassAltIconLightClassic, WineGlassAltIconRegular as WineGlassAltIconRegularClassic, WineGlassAltIconSolid as WineGlassAltIconSolidClassic, WineGlassAltIconThin as WineGlassAltIconThinClassic } from "../static/classic/w.js";
import { WineGlassAltIconLight as WineGlassAltIconLightDuotone, WineGlassAltIconRegular as WineGlassAltIconRegularDuotone, WineGlassAltIconThin as WineGlassAltIconThinDuotone } from "../static/duotone/w.js";
import { WineGlassAltIconLight as WineGlassAltIconLightSharp, WineGlassAltIconRegular as WineGlassAltIconRegularSharp, WineGlassAltIconSolid as WineGlassAltIconSolidSharp, WineGlassAltIconThin as WineGlassAltIconThinSharp } from "../static/sharp/w.js";
import { WineGlassAltIconLight as WineGlassAltIconLightSharpDuotone, WineGlassAltIconRegular as WineGlassAltIconRegularSharpDuotone, WineGlassAltIconThin as WineGlassAltIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WineGlassAltIconLightClassic,
    "regular": WineGlassAltIconRegularClassic,
    "solid": WineGlassAltIconSolidClassic,
    "thin": WineGlassAltIconThinClassic,
  },
  "duotone": {
    "light": WineGlassAltIconLightDuotone,
    "regular": WineGlassAltIconRegularDuotone,
    "thin": WineGlassAltIconThinDuotone,
  },
  "sharp": {
    "light": WineGlassAltIconLightSharp,
    "regular": WineGlassAltIconRegularSharp,
    "solid": WineGlassAltIconSolidSharp,
    "thin": WineGlassAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": WineGlassAltIconLightSharpDuotone,
    "regular": WineGlassAltIconRegularSharpDuotone,
    "thin": WineGlassAltIconThinSharpDuotone,
  },
};

export const WineGlassAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
