import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuoyIconLight as BuoyIconLightClassic, BuoyIconRegular as BuoyIconRegularClassic, BuoyIconSolid as BuoyIconSolidClassic, BuoyIconThin as BuoyIconThinClassic } from "../static/classic/b.js";
import { BuoyIconDefault as BuoyIconDefaultDuotone, BuoyIconLight as BuoyIconLightDuotone, BuoyIconRegular as BuoyIconRegularDuotone, BuoyIconThin as BuoyIconThinDuotone } from "../static/duotone/b.js";
import { BuoyIconLight as BuoyIconLightSharp, BuoyIconRegular as BuoyIconRegularSharp, BuoyIconSolid as BuoyIconSolidSharp, BuoyIconThin as BuoyIconThinSharp } from "../static/sharp/b.js";
import { BuoyIconLight as BuoyIconLightSharpDuotone, BuoyIconRegular as BuoyIconRegularSharpDuotone, BuoyIconSolid as BuoyIconSolidSharpDuotone, BuoyIconThin as BuoyIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BuoyIconLightClassic,
    "regular": BuoyIconRegularClassic,
    "solid": BuoyIconSolidClassic,
    "thin": BuoyIconThinClassic,
  },
  "duotone": {
    "default": BuoyIconDefaultDuotone,
    "light": BuoyIconLightDuotone,
    "regular": BuoyIconRegularDuotone,
    "thin": BuoyIconThinDuotone,
  },
  "sharp": {
    "light": BuoyIconLightSharp,
    "regular": BuoyIconRegularSharp,
    "solid": BuoyIconSolidSharp,
    "thin": BuoyIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuoyIconLightSharpDuotone,
    "regular": BuoyIconRegularSharpDuotone,
    "solid": BuoyIconSolidSharpDuotone,
    "thin": BuoyIconThinSharpDuotone,
  },
};

export const BuoyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
