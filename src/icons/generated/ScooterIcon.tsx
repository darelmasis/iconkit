import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScooterIconLight as ScooterIconLightClassic, ScooterIconRegular as ScooterIconRegularClassic, ScooterIconSolid as ScooterIconSolidClassic, ScooterIconThin as ScooterIconThinClassic } from "../static/classic/s.js";
import { ScooterIconDefault as ScooterIconDefaultDuotone, ScooterIconLight as ScooterIconLightDuotone, ScooterIconRegular as ScooterIconRegularDuotone, ScooterIconThin as ScooterIconThinDuotone } from "../static/duotone/s.js";
import { ScooterIconLight as ScooterIconLightSharp, ScooterIconRegular as ScooterIconRegularSharp, ScooterIconSolid as ScooterIconSolidSharp, ScooterIconThin as ScooterIconThinSharp } from "../static/sharp/s.js";
import { ScooterIconLight as ScooterIconLightSharpDuotone, ScooterIconRegular as ScooterIconRegularSharpDuotone, ScooterIconSolid as ScooterIconSolidSharpDuotone, ScooterIconThin as ScooterIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScooterIconLightClassic,
    "regular": ScooterIconRegularClassic,
    "solid": ScooterIconSolidClassic,
    "thin": ScooterIconThinClassic,
  },
  "duotone": {
    "default": ScooterIconDefaultDuotone,
    "light": ScooterIconLightDuotone,
    "regular": ScooterIconRegularDuotone,
    "thin": ScooterIconThinDuotone,
  },
  "sharp": {
    "light": ScooterIconLightSharp,
    "regular": ScooterIconRegularSharp,
    "solid": ScooterIconSolidSharp,
    "thin": ScooterIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScooterIconLightSharpDuotone,
    "regular": ScooterIconRegularSharpDuotone,
    "solid": ScooterIconSolidSharpDuotone,
    "thin": ScooterIconThinSharpDuotone,
  },
};

export const ScooterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
