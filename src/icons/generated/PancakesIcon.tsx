import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PancakesIconLight as PancakesIconLightClassic, PancakesIconRegular as PancakesIconRegularClassic, PancakesIconSolid as PancakesIconSolidClassic, PancakesIconThin as PancakesIconThinClassic } from "../static/classic/p.js";
import { PancakesIconDefault as PancakesIconDefaultDuotone, PancakesIconLight as PancakesIconLightDuotone, PancakesIconRegular as PancakesIconRegularDuotone, PancakesIconThin as PancakesIconThinDuotone } from "../static/duotone/p.js";
import { PancakesIconLight as PancakesIconLightSharp, PancakesIconRegular as PancakesIconRegularSharp, PancakesIconSolid as PancakesIconSolidSharp, PancakesIconThin as PancakesIconThinSharp } from "../static/sharp/p.js";
import { PancakesIconLight as PancakesIconLightSharpDuotone, PancakesIconRegular as PancakesIconRegularSharpDuotone, PancakesIconSolid as PancakesIconSolidSharpDuotone, PancakesIconThin as PancakesIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PancakesIconLightClassic,
    "regular": PancakesIconRegularClassic,
    "solid": PancakesIconSolidClassic,
    "thin": PancakesIconThinClassic,
  },
  "duotone": {
    "default": PancakesIconDefaultDuotone,
    "light": PancakesIconLightDuotone,
    "regular": PancakesIconRegularDuotone,
    "thin": PancakesIconThinDuotone,
  },
  "sharp": {
    "light": PancakesIconLightSharp,
    "regular": PancakesIconRegularSharp,
    "solid": PancakesIconSolidSharp,
    "thin": PancakesIconThinSharp,
  },
  "sharp-duotone": {
    "light": PancakesIconLightSharpDuotone,
    "regular": PancakesIconRegularSharpDuotone,
    "solid": PancakesIconSolidSharpDuotone,
    "thin": PancakesIconThinSharpDuotone,
  },
};

export const PancakesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
