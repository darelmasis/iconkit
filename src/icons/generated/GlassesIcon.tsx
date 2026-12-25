import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlassesIconLight as GlassesIconLightClassic, GlassesIconRegular as GlassesIconRegularClassic, GlassesIconSolid as GlassesIconSolidClassic, GlassesIconThin as GlassesIconThinClassic } from "../static/classic/g.js";
import { GlassesIconDefault as GlassesIconDefaultDuotone, GlassesIconLight as GlassesIconLightDuotone, GlassesIconRegular as GlassesIconRegularDuotone, GlassesIconThin as GlassesIconThinDuotone } from "../static/duotone/g.js";
import { GlassesIconLight as GlassesIconLightSharp, GlassesIconRegular as GlassesIconRegularSharp, GlassesIconSolid as GlassesIconSolidSharp, GlassesIconThin as GlassesIconThinSharp } from "../static/sharp/g.js";
import { GlassesIconLight as GlassesIconLightSharpDuotone, GlassesIconRegular as GlassesIconRegularSharpDuotone, GlassesIconSolid as GlassesIconSolidSharpDuotone, GlassesIconThin as GlassesIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlassesIconLightClassic,
    "regular": GlassesIconRegularClassic,
    "solid": GlassesIconSolidClassic,
    "thin": GlassesIconThinClassic,
  },
  "duotone": {
    "default": GlassesIconDefaultDuotone,
    "light": GlassesIconLightDuotone,
    "regular": GlassesIconRegularDuotone,
    "thin": GlassesIconThinDuotone,
  },
  "sharp": {
    "light": GlassesIconLightSharp,
    "regular": GlassesIconRegularSharp,
    "solid": GlassesIconSolidSharp,
    "thin": GlassesIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlassesIconLightSharpDuotone,
    "regular": GlassesIconRegularSharpDuotone,
    "solid": GlassesIconSolidSharpDuotone,
    "thin": GlassesIconThinSharpDuotone,
  },
};

export const GlassesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
