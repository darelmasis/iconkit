import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PineappleIconLight as PineappleIconLightClassic, PineappleIconRegular as PineappleIconRegularClassic, PineappleIconSolid as PineappleIconSolidClassic, PineappleIconThin as PineappleIconThinClassic } from "../static/classic/p.js";
import { PineappleIconDefault as PineappleIconDefaultDuotone, PineappleIconLight as PineappleIconLightDuotone, PineappleIconRegular as PineappleIconRegularDuotone, PineappleIconThin as PineappleIconThinDuotone } from "../static/duotone/p.js";
import { PineappleIconLight as PineappleIconLightSharp, PineappleIconRegular as PineappleIconRegularSharp, PineappleIconSolid as PineappleIconSolidSharp, PineappleIconThin as PineappleIconThinSharp } from "../static/sharp/p.js";
import { PineappleIconLight as PineappleIconLightSharpDuotone, PineappleIconRegular as PineappleIconRegularSharpDuotone, PineappleIconSolid as PineappleIconSolidSharpDuotone, PineappleIconThin as PineappleIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PineappleIconLightClassic,
    "regular": PineappleIconRegularClassic,
    "solid": PineappleIconSolidClassic,
    "thin": PineappleIconThinClassic,
  },
  "duotone": {
    "default": PineappleIconDefaultDuotone,
    "light": PineappleIconLightDuotone,
    "regular": PineappleIconRegularDuotone,
    "thin": PineappleIconThinDuotone,
  },
  "sharp": {
    "light": PineappleIconLightSharp,
    "regular": PineappleIconRegularSharp,
    "solid": PineappleIconSolidSharp,
    "thin": PineappleIconThinSharp,
  },
  "sharp-duotone": {
    "light": PineappleIconLightSharpDuotone,
    "regular": PineappleIconRegularSharpDuotone,
    "solid": PineappleIconSolidSharpDuotone,
    "thin": PineappleIconThinSharpDuotone,
  },
};

export const PineappleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
