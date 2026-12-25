import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlassIconLight as GlassIconLightClassic, GlassIconRegular as GlassIconRegularClassic, GlassIconSolid as GlassIconSolidClassic, GlassIconThin as GlassIconThinClassic } from "../static/classic/g.js";
import { GlassIconDefault as GlassIconDefaultDuotone, GlassIconLight as GlassIconLightDuotone, GlassIconRegular as GlassIconRegularDuotone, GlassIconThin as GlassIconThinDuotone } from "../static/duotone/g.js";
import { GlassIconLight as GlassIconLightSharp, GlassIconRegular as GlassIconRegularSharp, GlassIconSolid as GlassIconSolidSharp, GlassIconThin as GlassIconThinSharp } from "../static/sharp/g.js";
import { GlassIconLight as GlassIconLightSharpDuotone, GlassIconRegular as GlassIconRegularSharpDuotone, GlassIconSolid as GlassIconSolidSharpDuotone, GlassIconThin as GlassIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlassIconLightClassic,
    "regular": GlassIconRegularClassic,
    "solid": GlassIconSolidClassic,
    "thin": GlassIconThinClassic,
  },
  "duotone": {
    "default": GlassIconDefaultDuotone,
    "light": GlassIconLightDuotone,
    "regular": GlassIconRegularDuotone,
    "thin": GlassIconThinDuotone,
  },
  "sharp": {
    "light": GlassIconLightSharp,
    "regular": GlassIconRegularSharp,
    "solid": GlassIconSolidSharp,
    "thin": GlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlassIconLightSharpDuotone,
    "regular": GlassIconRegularSharpDuotone,
    "solid": GlassIconSolidSharpDuotone,
    "thin": GlassIconThinSharpDuotone,
  },
};

export const GlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
