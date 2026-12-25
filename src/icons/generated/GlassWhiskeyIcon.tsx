import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlassWhiskeyIconLight as GlassWhiskeyIconLightClassic, GlassWhiskeyIconRegular as GlassWhiskeyIconRegularClassic, GlassWhiskeyIconSolid as GlassWhiskeyIconSolidClassic, GlassWhiskeyIconThin as GlassWhiskeyIconThinClassic } from "../static/classic/g.js";
import { GlassWhiskeyIconDefault as GlassWhiskeyIconDefaultDuotone, GlassWhiskeyIconLight as GlassWhiskeyIconLightDuotone, GlassWhiskeyIconRegular as GlassWhiskeyIconRegularDuotone, GlassWhiskeyIconThin as GlassWhiskeyIconThinDuotone } from "../static/duotone/g.js";
import { GlassWhiskeyIconLight as GlassWhiskeyIconLightSharp, GlassWhiskeyIconRegular as GlassWhiskeyIconRegularSharp, GlassWhiskeyIconSolid as GlassWhiskeyIconSolidSharp, GlassWhiskeyIconThin as GlassWhiskeyIconThinSharp } from "../static/sharp/g.js";
import { GlassWhiskeyIconLight as GlassWhiskeyIconLightSharpDuotone, GlassWhiskeyIconRegular as GlassWhiskeyIconRegularSharpDuotone, GlassWhiskeyIconSolid as GlassWhiskeyIconSolidSharpDuotone, GlassWhiskeyIconThin as GlassWhiskeyIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlassWhiskeyIconLightClassic,
    "regular": GlassWhiskeyIconRegularClassic,
    "solid": GlassWhiskeyIconSolidClassic,
    "thin": GlassWhiskeyIconThinClassic,
  },
  "duotone": {
    "default": GlassWhiskeyIconDefaultDuotone,
    "light": GlassWhiskeyIconLightDuotone,
    "regular": GlassWhiskeyIconRegularDuotone,
    "thin": GlassWhiskeyIconThinDuotone,
  },
  "sharp": {
    "light": GlassWhiskeyIconLightSharp,
    "regular": GlassWhiskeyIconRegularSharp,
    "solid": GlassWhiskeyIconSolidSharp,
    "thin": GlassWhiskeyIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlassWhiskeyIconLightSharpDuotone,
    "regular": GlassWhiskeyIconRegularSharpDuotone,
    "solid": GlassWhiskeyIconSolidSharpDuotone,
    "thin": GlassWhiskeyIconThinSharpDuotone,
  },
};

export const GlassWhiskeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
