import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneOfficeIconLight as PhoneOfficeIconLightClassic, PhoneOfficeIconRegular as PhoneOfficeIconRegularClassic, PhoneOfficeIconSolid as PhoneOfficeIconSolidClassic, PhoneOfficeIconThin as PhoneOfficeIconThinClassic } from "../static/classic/p.js";
import { PhoneOfficeIconDefault as PhoneOfficeIconDefaultDuotone, PhoneOfficeIconLight as PhoneOfficeIconLightDuotone, PhoneOfficeIconRegular as PhoneOfficeIconRegularDuotone, PhoneOfficeIconThin as PhoneOfficeIconThinDuotone } from "../static/duotone/p.js";
import { PhoneOfficeIconLight as PhoneOfficeIconLightSharp, PhoneOfficeIconRegular as PhoneOfficeIconRegularSharp, PhoneOfficeIconSolid as PhoneOfficeIconSolidSharp, PhoneOfficeIconThin as PhoneOfficeIconThinSharp } from "../static/sharp/p.js";
import { PhoneOfficeIconLight as PhoneOfficeIconLightSharpDuotone, PhoneOfficeIconRegular as PhoneOfficeIconRegularSharpDuotone, PhoneOfficeIconSolid as PhoneOfficeIconSolidSharpDuotone, PhoneOfficeIconThin as PhoneOfficeIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneOfficeIconLightClassic,
    "regular": PhoneOfficeIconRegularClassic,
    "solid": PhoneOfficeIconSolidClassic,
    "thin": PhoneOfficeIconThinClassic,
  },
  "duotone": {
    "default": PhoneOfficeIconDefaultDuotone,
    "light": PhoneOfficeIconLightDuotone,
    "regular": PhoneOfficeIconRegularDuotone,
    "thin": PhoneOfficeIconThinDuotone,
  },
  "sharp": {
    "light": PhoneOfficeIconLightSharp,
    "regular": PhoneOfficeIconRegularSharp,
    "solid": PhoneOfficeIconSolidSharp,
    "thin": PhoneOfficeIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneOfficeIconLightSharpDuotone,
    "regular": PhoneOfficeIconRegularSharpDuotone,
    "solid": PhoneOfficeIconSolidSharpDuotone,
    "thin": PhoneOfficeIconThinSharpDuotone,
  },
};

export const PhoneOfficeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
