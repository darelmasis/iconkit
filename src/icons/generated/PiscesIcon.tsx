import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PiscesIconLight as PiscesIconLightClassic, PiscesIconRegular as PiscesIconRegularClassic, PiscesIconSolid as PiscesIconSolidClassic, PiscesIconThin as PiscesIconThinClassic } from "../static/classic/p.js";
import { PiscesIconLight as PiscesIconLightDuotone, PiscesIconRegular as PiscesIconRegularDuotone, PiscesIconThin as PiscesIconThinDuotone } from "../static/duotone/p.js";
import { PiscesIconLight as PiscesIconLightSharp, PiscesIconRegular as PiscesIconRegularSharp, PiscesIconSolid as PiscesIconSolidSharp, PiscesIconThin as PiscesIconThinSharp } from "../static/sharp/p.js";
import { PiscesIconLight as PiscesIconLightSharpDuotone, PiscesIconRegular as PiscesIconRegularSharpDuotone, PiscesIconThin as PiscesIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PiscesIconLightClassic,
    "regular": PiscesIconRegularClassic,
    "solid": PiscesIconSolidClassic,
    "thin": PiscesIconThinClassic,
  },
  "duotone": {
    "light": PiscesIconLightDuotone,
    "regular": PiscesIconRegularDuotone,
    "thin": PiscesIconThinDuotone,
  },
  "sharp": {
    "light": PiscesIconLightSharp,
    "regular": PiscesIconRegularSharp,
    "solid": PiscesIconSolidSharp,
    "thin": PiscesIconThinSharp,
  },
  "sharp-duotone": {
    "light": PiscesIconLightSharpDuotone,
    "regular": PiscesIconRegularSharpDuotone,
    "thin": PiscesIconThinSharpDuotone,
  },
};

export const PiscesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
