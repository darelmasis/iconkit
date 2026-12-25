import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlassWhiskeyRocksIconLight as GlassWhiskeyRocksIconLightClassic, GlassWhiskeyRocksIconRegular as GlassWhiskeyRocksIconRegularClassic, GlassWhiskeyRocksIconSolid as GlassWhiskeyRocksIconSolidClassic, GlassWhiskeyRocksIconThin as GlassWhiskeyRocksIconThinClassic } from "../static/classic/g.js";
import { GlassWhiskeyRocksIconDefault as GlassWhiskeyRocksIconDefaultDuotone, GlassWhiskeyRocksIconLight as GlassWhiskeyRocksIconLightDuotone, GlassWhiskeyRocksIconRegular as GlassWhiskeyRocksIconRegularDuotone, GlassWhiskeyRocksIconThin as GlassWhiskeyRocksIconThinDuotone } from "../static/duotone/g.js";
import { GlassWhiskeyRocksIconLight as GlassWhiskeyRocksIconLightSharp, GlassWhiskeyRocksIconRegular as GlassWhiskeyRocksIconRegularSharp, GlassWhiskeyRocksIconSolid as GlassWhiskeyRocksIconSolidSharp, GlassWhiskeyRocksIconThin as GlassWhiskeyRocksIconThinSharp } from "../static/sharp/g.js";
import { GlassWhiskeyRocksIconLight as GlassWhiskeyRocksIconLightSharpDuotone, GlassWhiskeyRocksIconRegular as GlassWhiskeyRocksIconRegularSharpDuotone, GlassWhiskeyRocksIconSolid as GlassWhiskeyRocksIconSolidSharpDuotone, GlassWhiskeyRocksIconThin as GlassWhiskeyRocksIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlassWhiskeyRocksIconLightClassic,
    "regular": GlassWhiskeyRocksIconRegularClassic,
    "solid": GlassWhiskeyRocksIconSolidClassic,
    "thin": GlassWhiskeyRocksIconThinClassic,
  },
  "duotone": {
    "default": GlassWhiskeyRocksIconDefaultDuotone,
    "light": GlassWhiskeyRocksIconLightDuotone,
    "regular": GlassWhiskeyRocksIconRegularDuotone,
    "thin": GlassWhiskeyRocksIconThinDuotone,
  },
  "sharp": {
    "light": GlassWhiskeyRocksIconLightSharp,
    "regular": GlassWhiskeyRocksIconRegularSharp,
    "solid": GlassWhiskeyRocksIconSolidSharp,
    "thin": GlassWhiskeyRocksIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlassWhiskeyRocksIconLightSharpDuotone,
    "regular": GlassWhiskeyRocksIconRegularSharpDuotone,
    "solid": GlassWhiskeyRocksIconSolidSharpDuotone,
    "thin": GlassWhiskeyRocksIconThinSharpDuotone,
  },
};

export const GlassWhiskeyRocksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
