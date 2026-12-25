import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneRotaryIconLight as PhoneRotaryIconLightClassic, PhoneRotaryIconRegular as PhoneRotaryIconRegularClassic, PhoneRotaryIconSolid as PhoneRotaryIconSolidClassic, PhoneRotaryIconThin as PhoneRotaryIconThinClassic } from "../static/classic/p.js";
import { PhoneRotaryIconDefault as PhoneRotaryIconDefaultDuotone, PhoneRotaryIconLight as PhoneRotaryIconLightDuotone, PhoneRotaryIconRegular as PhoneRotaryIconRegularDuotone, PhoneRotaryIconThin as PhoneRotaryIconThinDuotone } from "../static/duotone/p.js";
import { PhoneRotaryIconSolid as PhoneRotaryIconSolidMosaic } from "../static/mosaic/p.js";
import { PhoneRotaryIconLight as PhoneRotaryIconLightSharp, PhoneRotaryIconRegular as PhoneRotaryIconRegularSharp, PhoneRotaryIconSolid as PhoneRotaryIconSolidSharp, PhoneRotaryIconThin as PhoneRotaryIconThinSharp } from "../static/sharp/p.js";
import { PhoneRotaryIconLight as PhoneRotaryIconLightSharpDuotone, PhoneRotaryIconRegular as PhoneRotaryIconRegularSharpDuotone, PhoneRotaryIconSolid as PhoneRotaryIconSolidSharpDuotone, PhoneRotaryIconThin as PhoneRotaryIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneRotaryIconLightClassic,
    "regular": PhoneRotaryIconRegularClassic,
    "solid": PhoneRotaryIconSolidClassic,
    "thin": PhoneRotaryIconThinClassic,
  },
  "duotone": {
    "default": PhoneRotaryIconDefaultDuotone,
    "light": PhoneRotaryIconLightDuotone,
    "regular": PhoneRotaryIconRegularDuotone,
    "thin": PhoneRotaryIconThinDuotone,
  },
  "mosaic": {
    "solid": PhoneRotaryIconSolidMosaic,
  },
  "sharp": {
    "light": PhoneRotaryIconLightSharp,
    "regular": PhoneRotaryIconRegularSharp,
    "solid": PhoneRotaryIconSolidSharp,
    "thin": PhoneRotaryIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneRotaryIconLightSharpDuotone,
    "regular": PhoneRotaryIconRegularSharpDuotone,
    "solid": PhoneRotaryIconSolidSharpDuotone,
    "thin": PhoneRotaryIconThinSharpDuotone,
  },
};

export const PhoneRotaryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
