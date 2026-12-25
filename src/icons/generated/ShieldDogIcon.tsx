import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShieldDogIconLight as ShieldDogIconLightClassic, ShieldDogIconRegular as ShieldDogIconRegularClassic, ShieldDogIconSolid as ShieldDogIconSolidClassic, ShieldDogIconThin as ShieldDogIconThinClassic } from "../static/classic/s.js";
import { ShieldDogIconDefault as ShieldDogIconDefaultDuotone, ShieldDogIconLight as ShieldDogIconLightDuotone, ShieldDogIconRegular as ShieldDogIconRegularDuotone, ShieldDogIconThin as ShieldDogIconThinDuotone } from "../static/duotone/s.js";
import { ShieldDogIconLight as ShieldDogIconLightSharp, ShieldDogIconRegular as ShieldDogIconRegularSharp, ShieldDogIconSolid as ShieldDogIconSolidSharp, ShieldDogIconThin as ShieldDogIconThinSharp } from "../static/sharp/s.js";
import { ShieldDogIconLight as ShieldDogIconLightSharpDuotone, ShieldDogIconRegular as ShieldDogIconRegularSharpDuotone, ShieldDogIconSolid as ShieldDogIconSolidSharpDuotone, ShieldDogIconThin as ShieldDogIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShieldDogIconLightClassic,
    "regular": ShieldDogIconRegularClassic,
    "solid": ShieldDogIconSolidClassic,
    "thin": ShieldDogIconThinClassic,
  },
  "duotone": {
    "default": ShieldDogIconDefaultDuotone,
    "light": ShieldDogIconLightDuotone,
    "regular": ShieldDogIconRegularDuotone,
    "thin": ShieldDogIconThinDuotone,
  },
  "sharp": {
    "light": ShieldDogIconLightSharp,
    "regular": ShieldDogIconRegularSharp,
    "solid": ShieldDogIconSolidSharp,
    "thin": ShieldDogIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShieldDogIconLightSharpDuotone,
    "regular": ShieldDogIconRegularSharpDuotone,
    "solid": ShieldDogIconSolidSharpDuotone,
    "thin": ShieldDogIconThinSharpDuotone,
  },
};

export const ShieldDogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
