import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneSquareAltIconLight as PhoneSquareAltIconLightClassic, PhoneSquareAltIconRegular as PhoneSquareAltIconRegularClassic, PhoneSquareAltIconSolid as PhoneSquareAltIconSolidClassic, PhoneSquareAltIconThin as PhoneSquareAltIconThinClassic } from "../static/classic/p.js";
import { PhoneSquareAltIconDefault as PhoneSquareAltIconDefaultDuotone, PhoneSquareAltIconLight as PhoneSquareAltIconLightDuotone, PhoneSquareAltIconRegular as PhoneSquareAltIconRegularDuotone, PhoneSquareAltIconThin as PhoneSquareAltIconThinDuotone } from "../static/duotone/p.js";
import { PhoneSquareAltIconLight as PhoneSquareAltIconLightSharp, PhoneSquareAltIconRegular as PhoneSquareAltIconRegularSharp, PhoneSquareAltIconSolid as PhoneSquareAltIconSolidSharp, PhoneSquareAltIconThin as PhoneSquareAltIconThinSharp } from "../static/sharp/p.js";
import { PhoneSquareAltIconLight as PhoneSquareAltIconLightSharpDuotone, PhoneSquareAltIconRegular as PhoneSquareAltIconRegularSharpDuotone, PhoneSquareAltIconSolid as PhoneSquareAltIconSolidSharpDuotone, PhoneSquareAltIconThin as PhoneSquareAltIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneSquareAltIconLightClassic,
    "regular": PhoneSquareAltIconRegularClassic,
    "solid": PhoneSquareAltIconSolidClassic,
    "thin": PhoneSquareAltIconThinClassic,
  },
  "duotone": {
    "default": PhoneSquareAltIconDefaultDuotone,
    "light": PhoneSquareAltIconLightDuotone,
    "regular": PhoneSquareAltIconRegularDuotone,
    "thin": PhoneSquareAltIconThinDuotone,
  },
  "sharp": {
    "light": PhoneSquareAltIconLightSharp,
    "regular": PhoneSquareAltIconRegularSharp,
    "solid": PhoneSquareAltIconSolidSharp,
    "thin": PhoneSquareAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneSquareAltIconLightSharpDuotone,
    "regular": PhoneSquareAltIconRegularSharpDuotone,
    "solid": PhoneSquareAltIconSolidSharpDuotone,
    "thin": PhoneSquareAltIconThinSharpDuotone,
  },
};

export const PhoneSquareAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
