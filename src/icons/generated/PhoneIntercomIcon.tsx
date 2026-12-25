import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneIntercomIconLight as PhoneIntercomIconLightClassic, PhoneIntercomIconRegular as PhoneIntercomIconRegularClassic, PhoneIntercomIconSolid as PhoneIntercomIconSolidClassic, PhoneIntercomIconThin as PhoneIntercomIconThinClassic } from "../static/classic/p.js";
import { PhoneIntercomIconDefault as PhoneIntercomIconDefaultDuotone, PhoneIntercomIconLight as PhoneIntercomIconLightDuotone, PhoneIntercomIconRegular as PhoneIntercomIconRegularDuotone, PhoneIntercomIconThin as PhoneIntercomIconThinDuotone } from "../static/duotone/p.js";
import { PhoneIntercomIconLight as PhoneIntercomIconLightSharp, PhoneIntercomIconRegular as PhoneIntercomIconRegularSharp, PhoneIntercomIconSolid as PhoneIntercomIconSolidSharp, PhoneIntercomIconThin as PhoneIntercomIconThinSharp } from "../static/sharp/p.js";
import { PhoneIntercomIconLight as PhoneIntercomIconLightSharpDuotone, PhoneIntercomIconRegular as PhoneIntercomIconRegularSharpDuotone, PhoneIntercomIconSolid as PhoneIntercomIconSolidSharpDuotone, PhoneIntercomIconThin as PhoneIntercomIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneIntercomIconLightClassic,
    "regular": PhoneIntercomIconRegularClassic,
    "solid": PhoneIntercomIconSolidClassic,
    "thin": PhoneIntercomIconThinClassic,
  },
  "duotone": {
    "default": PhoneIntercomIconDefaultDuotone,
    "light": PhoneIntercomIconLightDuotone,
    "regular": PhoneIntercomIconRegularDuotone,
    "thin": PhoneIntercomIconThinDuotone,
  },
  "sharp": {
    "light": PhoneIntercomIconLightSharp,
    "regular": PhoneIntercomIconRegularSharp,
    "solid": PhoneIntercomIconSolidSharp,
    "thin": PhoneIntercomIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneIntercomIconLightSharpDuotone,
    "regular": PhoneIntercomIconRegularSharpDuotone,
    "solid": PhoneIntercomIconSolidSharpDuotone,
    "thin": PhoneIntercomIconThinSharpDuotone,
  },
};

export const PhoneIntercomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
