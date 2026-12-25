import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarsProgressIconLight as BarsProgressIconLightClassic, BarsProgressIconRegular as BarsProgressIconRegularClassic, BarsProgressIconSolid as BarsProgressIconSolidClassic, BarsProgressIconThin as BarsProgressIconThinClassic } from "../static/classic/b.js";
import { BarsProgressIconDefault as BarsProgressIconDefaultDuotone, BarsProgressIconLight as BarsProgressIconLightDuotone, BarsProgressIconRegular as BarsProgressIconRegularDuotone, BarsProgressIconThin as BarsProgressIconThinDuotone } from "../static/duotone/b.js";
import { BarsProgressIconLight as BarsProgressIconLightSharp, BarsProgressIconRegular as BarsProgressIconRegularSharp, BarsProgressIconSolid as BarsProgressIconSolidSharp, BarsProgressIconThin as BarsProgressIconThinSharp } from "../static/sharp/b.js";
import { BarsProgressIconLight as BarsProgressIconLightSharpDuotone, BarsProgressIconRegular as BarsProgressIconRegularSharpDuotone, BarsProgressIconSolid as BarsProgressIconSolidSharpDuotone, BarsProgressIconThin as BarsProgressIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarsProgressIconLightClassic,
    "regular": BarsProgressIconRegularClassic,
    "solid": BarsProgressIconSolidClassic,
    "thin": BarsProgressIconThinClassic,
  },
  "duotone": {
    "default": BarsProgressIconDefaultDuotone,
    "light": BarsProgressIconLightDuotone,
    "regular": BarsProgressIconRegularDuotone,
    "thin": BarsProgressIconThinDuotone,
  },
  "sharp": {
    "light": BarsProgressIconLightSharp,
    "regular": BarsProgressIconRegularSharp,
    "solid": BarsProgressIconSolidSharp,
    "thin": BarsProgressIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarsProgressIconLightSharpDuotone,
    "regular": BarsProgressIconRegularSharpDuotone,
    "solid": BarsProgressIconSolidSharpDuotone,
    "thin": BarsProgressIconThinSharpDuotone,
  },
};

export const BarsProgressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
