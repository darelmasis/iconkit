import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneSquareDownIconLight as PhoneSquareDownIconLightClassic, PhoneSquareDownIconRegular as PhoneSquareDownIconRegularClassic, PhoneSquareDownIconSolid as PhoneSquareDownIconSolidClassic, PhoneSquareDownIconThin as PhoneSquareDownIconThinClassic } from "../static/classic/p.js";
import { PhoneSquareDownIconDefault as PhoneSquareDownIconDefaultDuotone, PhoneSquareDownIconLight as PhoneSquareDownIconLightDuotone, PhoneSquareDownIconRegular as PhoneSquareDownIconRegularDuotone, PhoneSquareDownIconThin as PhoneSquareDownIconThinDuotone } from "../static/duotone/p.js";
import { PhoneSquareDownIconLight as PhoneSquareDownIconLightSharp, PhoneSquareDownIconRegular as PhoneSquareDownIconRegularSharp, PhoneSquareDownIconSolid as PhoneSquareDownIconSolidSharp, PhoneSquareDownIconThin as PhoneSquareDownIconThinSharp } from "../static/sharp/p.js";
import { PhoneSquareDownIconLight as PhoneSquareDownIconLightSharpDuotone, PhoneSquareDownIconRegular as PhoneSquareDownIconRegularSharpDuotone, PhoneSquareDownIconSolid as PhoneSquareDownIconSolidSharpDuotone, PhoneSquareDownIconThin as PhoneSquareDownIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneSquareDownIconLightClassic,
    "regular": PhoneSquareDownIconRegularClassic,
    "solid": PhoneSquareDownIconSolidClassic,
    "thin": PhoneSquareDownIconThinClassic,
  },
  "duotone": {
    "default": PhoneSquareDownIconDefaultDuotone,
    "light": PhoneSquareDownIconLightDuotone,
    "regular": PhoneSquareDownIconRegularDuotone,
    "thin": PhoneSquareDownIconThinDuotone,
  },
  "sharp": {
    "light": PhoneSquareDownIconLightSharp,
    "regular": PhoneSquareDownIconRegularSharp,
    "solid": PhoneSquareDownIconSolidSharp,
    "thin": PhoneSquareDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneSquareDownIconLightSharpDuotone,
    "regular": PhoneSquareDownIconRegularSharpDuotone,
    "solid": PhoneSquareDownIconSolidSharpDuotone,
    "thin": PhoneSquareDownIconThinSharpDuotone,
  },
};

export const PhoneSquareDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
