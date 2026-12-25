import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PepperIconLight as PepperIconLightClassic, PepperIconRegular as PepperIconRegularClassic, PepperIconSolid as PepperIconSolidClassic, PepperIconThin as PepperIconThinClassic } from "../static/classic/p.js";
import { PepperIconDefault as PepperIconDefaultDuotone, PepperIconLight as PepperIconLightDuotone, PepperIconRegular as PepperIconRegularDuotone, PepperIconThin as PepperIconThinDuotone } from "../static/duotone/p.js";
import { PepperIconLight as PepperIconLightSharp, PepperIconRegular as PepperIconRegularSharp, PepperIconSolid as PepperIconSolidSharp, PepperIconThin as PepperIconThinSharp } from "../static/sharp/p.js";
import { PepperIconLight as PepperIconLightSharpDuotone, PepperIconRegular as PepperIconRegularSharpDuotone, PepperIconSolid as PepperIconSolidSharpDuotone, PepperIconThin as PepperIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PepperIconLightClassic,
    "regular": PepperIconRegularClassic,
    "solid": PepperIconSolidClassic,
    "thin": PepperIconThinClassic,
  },
  "duotone": {
    "default": PepperIconDefaultDuotone,
    "light": PepperIconLightDuotone,
    "regular": PepperIconRegularDuotone,
    "thin": PepperIconThinDuotone,
  },
  "sharp": {
    "light": PepperIconLightSharp,
    "regular": PepperIconRegularSharp,
    "solid": PepperIconSolidSharp,
    "thin": PepperIconThinSharp,
  },
  "sharp-duotone": {
    "light": PepperIconLightSharpDuotone,
    "regular": PepperIconRegularSharpDuotone,
    "solid": PepperIconSolidSharpDuotone,
    "thin": PepperIconThinSharpDuotone,
  },
};

export const PepperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
