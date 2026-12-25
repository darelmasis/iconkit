import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WineGlassIconLight as WineGlassIconLightClassic, WineGlassIconRegular as WineGlassIconRegularClassic, WineGlassIconSolid as WineGlassIconSolidClassic, WineGlassIconThin as WineGlassIconThinClassic } from "../static/classic/w.js";
import { WineGlassIconDefault as WineGlassIconDefaultDuotone, WineGlassIconLight as WineGlassIconLightDuotone, WineGlassIconRegular as WineGlassIconRegularDuotone, WineGlassIconThin as WineGlassIconThinDuotone } from "../static/duotone/w.js";
import { WineGlassIconLight as WineGlassIconLightSharp, WineGlassIconRegular as WineGlassIconRegularSharp, WineGlassIconSolid as WineGlassIconSolidSharp, WineGlassIconThin as WineGlassIconThinSharp } from "../static/sharp/w.js";
import { WineGlassIconLight as WineGlassIconLightSharpDuotone, WineGlassIconRegular as WineGlassIconRegularSharpDuotone, WineGlassIconSolid as WineGlassIconSolidSharpDuotone, WineGlassIconThin as WineGlassIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WineGlassIconLightClassic,
    "regular": WineGlassIconRegularClassic,
    "solid": WineGlassIconSolidClassic,
    "thin": WineGlassIconThinClassic,
  },
  "duotone": {
    "default": WineGlassIconDefaultDuotone,
    "light": WineGlassIconLightDuotone,
    "regular": WineGlassIconRegularDuotone,
    "thin": WineGlassIconThinDuotone,
  },
  "sharp": {
    "light": WineGlassIconLightSharp,
    "regular": WineGlassIconRegularSharp,
    "solid": WineGlassIconSolidSharp,
    "thin": WineGlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": WineGlassIconLightSharpDuotone,
    "regular": WineGlassIconRegularSharpDuotone,
    "solid": WineGlassIconSolidSharpDuotone,
    "thin": WineGlassIconThinSharpDuotone,
  },
};

export const WineGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
