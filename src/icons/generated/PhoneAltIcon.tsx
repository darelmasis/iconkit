import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneAltIconLight as PhoneAltIconLightClassic, PhoneAltIconRegular as PhoneAltIconRegularClassic, PhoneAltIconSolid as PhoneAltIconSolidClassic, PhoneAltIconThin as PhoneAltIconThinClassic } from "../static/classic/p.js";
import { PhoneAltIconDefault as PhoneAltIconDefaultDuotone, PhoneAltIconLight as PhoneAltIconLightDuotone, PhoneAltIconRegular as PhoneAltIconRegularDuotone, PhoneAltIconThin as PhoneAltIconThinDuotone } from "../static/duotone/p.js";
import { PhoneAltIconLight as PhoneAltIconLightSharp, PhoneAltIconRegular as PhoneAltIconRegularSharp, PhoneAltIconSolid as PhoneAltIconSolidSharp, PhoneAltIconThin as PhoneAltIconThinSharp } from "../static/sharp/p.js";
import { PhoneAltIconLight as PhoneAltIconLightSharpDuotone, PhoneAltIconRegular as PhoneAltIconRegularSharpDuotone, PhoneAltIconSolid as PhoneAltIconSolidSharpDuotone, PhoneAltIconThin as PhoneAltIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneAltIconLightClassic,
    "regular": PhoneAltIconRegularClassic,
    "solid": PhoneAltIconSolidClassic,
    "thin": PhoneAltIconThinClassic,
  },
  "duotone": {
    "default": PhoneAltIconDefaultDuotone,
    "light": PhoneAltIconLightDuotone,
    "regular": PhoneAltIconRegularDuotone,
    "thin": PhoneAltIconThinDuotone,
  },
  "sharp": {
    "light": PhoneAltIconLightSharp,
    "regular": PhoneAltIconRegularSharp,
    "solid": PhoneAltIconSolidSharp,
    "thin": PhoneAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneAltIconLightSharpDuotone,
    "regular": PhoneAltIconRegularSharpDuotone,
    "solid": PhoneAltIconSolidSharpDuotone,
    "thin": PhoneAltIconThinSharpDuotone,
  },
};

export const PhoneAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
