import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneSquareIconLight as PhoneSquareIconLightClassic, PhoneSquareIconRegular as PhoneSquareIconRegularClassic, PhoneSquareIconSolid as PhoneSquareIconSolidClassic, PhoneSquareIconThin as PhoneSquareIconThinClassic } from "../static/classic/p.js";
import { PhoneSquareIconDefault as PhoneSquareIconDefaultDuotone, PhoneSquareIconLight as PhoneSquareIconLightDuotone, PhoneSquareIconRegular as PhoneSquareIconRegularDuotone, PhoneSquareIconThin as PhoneSquareIconThinDuotone } from "../static/duotone/p.js";
import { PhoneSquareIconLight as PhoneSquareIconLightSharp, PhoneSquareIconRegular as PhoneSquareIconRegularSharp, PhoneSquareIconSolid as PhoneSquareIconSolidSharp, PhoneSquareIconThin as PhoneSquareIconThinSharp } from "../static/sharp/p.js";
import { PhoneSquareIconLight as PhoneSquareIconLightSharpDuotone, PhoneSquareIconRegular as PhoneSquareIconRegularSharpDuotone, PhoneSquareIconSolid as PhoneSquareIconSolidSharpDuotone, PhoneSquareIconThin as PhoneSquareIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneSquareIconLightClassic,
    "regular": PhoneSquareIconRegularClassic,
    "solid": PhoneSquareIconSolidClassic,
    "thin": PhoneSquareIconThinClassic,
  },
  "duotone": {
    "default": PhoneSquareIconDefaultDuotone,
    "light": PhoneSquareIconLightDuotone,
    "regular": PhoneSquareIconRegularDuotone,
    "thin": PhoneSquareIconThinDuotone,
  },
  "sharp": {
    "light": PhoneSquareIconLightSharp,
    "regular": PhoneSquareIconRegularSharp,
    "solid": PhoneSquareIconSolidSharp,
    "thin": PhoneSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneSquareIconLightSharpDuotone,
    "regular": PhoneSquareIconRegularSharpDuotone,
    "solid": PhoneSquareIconSolidSharpDuotone,
    "thin": PhoneSquareIconThinSharpDuotone,
  },
};

export const PhoneSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
