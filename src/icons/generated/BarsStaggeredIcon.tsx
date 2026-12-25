import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarsStaggeredIconLight as BarsStaggeredIconLightClassic, BarsStaggeredIconRegular as BarsStaggeredIconRegularClassic, BarsStaggeredIconSolid as BarsStaggeredIconSolidClassic, BarsStaggeredIconThin as BarsStaggeredIconThinClassic } from "../static/classic/b.js";
import { BarsStaggeredIconDefault as BarsStaggeredIconDefaultDuotone, BarsStaggeredIconLight as BarsStaggeredIconLightDuotone, BarsStaggeredIconRegular as BarsStaggeredIconRegularDuotone, BarsStaggeredIconThin as BarsStaggeredIconThinDuotone } from "../static/duotone/b.js";
import { BarsStaggeredIconLight as BarsStaggeredIconLightSharp, BarsStaggeredIconRegular as BarsStaggeredIconRegularSharp, BarsStaggeredIconSolid as BarsStaggeredIconSolidSharp, BarsStaggeredIconThin as BarsStaggeredIconThinSharp } from "../static/sharp/b.js";
import { BarsStaggeredIconLight as BarsStaggeredIconLightSharpDuotone, BarsStaggeredIconRegular as BarsStaggeredIconRegularSharpDuotone, BarsStaggeredIconSolid as BarsStaggeredIconSolidSharpDuotone, BarsStaggeredIconThin as BarsStaggeredIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarsStaggeredIconLightClassic,
    "regular": BarsStaggeredIconRegularClassic,
    "solid": BarsStaggeredIconSolidClassic,
    "thin": BarsStaggeredIconThinClassic,
  },
  "duotone": {
    "default": BarsStaggeredIconDefaultDuotone,
    "light": BarsStaggeredIconLightDuotone,
    "regular": BarsStaggeredIconRegularDuotone,
    "thin": BarsStaggeredIconThinDuotone,
  },
  "sharp": {
    "light": BarsStaggeredIconLightSharp,
    "regular": BarsStaggeredIconRegularSharp,
    "solid": BarsStaggeredIconSolidSharp,
    "thin": BarsStaggeredIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarsStaggeredIconLightSharpDuotone,
    "regular": BarsStaggeredIconRegularSharpDuotone,
    "solid": BarsStaggeredIconSolidSharpDuotone,
    "thin": BarsStaggeredIconThinSharpDuotone,
  },
};

export const BarsStaggeredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
