import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SaltShakerIconLight as SaltShakerIconLightClassic, SaltShakerIconRegular as SaltShakerIconRegularClassic, SaltShakerIconSolid as SaltShakerIconSolidClassic, SaltShakerIconThin as SaltShakerIconThinClassic } from "../static/classic/s.js";
import { SaltShakerIconDefault as SaltShakerIconDefaultDuotone, SaltShakerIconLight as SaltShakerIconLightDuotone, SaltShakerIconRegular as SaltShakerIconRegularDuotone, SaltShakerIconThin as SaltShakerIconThinDuotone } from "../static/duotone/s.js";
import { SaltShakerIconLight as SaltShakerIconLightSharp, SaltShakerIconRegular as SaltShakerIconRegularSharp, SaltShakerIconSolid as SaltShakerIconSolidSharp, SaltShakerIconThin as SaltShakerIconThinSharp } from "../static/sharp/s.js";
import { SaltShakerIconLight as SaltShakerIconLightSharpDuotone, SaltShakerIconRegular as SaltShakerIconRegularSharpDuotone, SaltShakerIconSolid as SaltShakerIconSolidSharpDuotone, SaltShakerIconThin as SaltShakerIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SaltShakerIconLightClassic,
    "regular": SaltShakerIconRegularClassic,
    "solid": SaltShakerIconSolidClassic,
    "thin": SaltShakerIconThinClassic,
  },
  "duotone": {
    "default": SaltShakerIconDefaultDuotone,
    "light": SaltShakerIconLightDuotone,
    "regular": SaltShakerIconRegularDuotone,
    "thin": SaltShakerIconThinDuotone,
  },
  "sharp": {
    "light": SaltShakerIconLightSharp,
    "regular": SaltShakerIconRegularSharp,
    "solid": SaltShakerIconSolidSharp,
    "thin": SaltShakerIconThinSharp,
  },
  "sharp-duotone": {
    "light": SaltShakerIconLightSharpDuotone,
    "regular": SaltShakerIconRegularSharpDuotone,
    "solid": SaltShakerIconSolidSharpDuotone,
    "thin": SaltShakerIconThinSharpDuotone,
  },
};

export const SaltShakerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
