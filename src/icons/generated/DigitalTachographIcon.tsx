import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DigitalTachographIconLight as DigitalTachographIconLightClassic, DigitalTachographIconRegular as DigitalTachographIconRegularClassic, DigitalTachographIconSolid as DigitalTachographIconSolidClassic, DigitalTachographIconThin as DigitalTachographIconThinClassic } from "../static/classic/d.js";
import { DigitalTachographIconDefault as DigitalTachographIconDefaultDuotone, DigitalTachographIconLight as DigitalTachographIconLightDuotone, DigitalTachographIconRegular as DigitalTachographIconRegularDuotone, DigitalTachographIconThin as DigitalTachographIconThinDuotone } from "../static/duotone/d.js";
import { DigitalTachographIconLight as DigitalTachographIconLightSharp, DigitalTachographIconRegular as DigitalTachographIconRegularSharp, DigitalTachographIconSolid as DigitalTachographIconSolidSharp, DigitalTachographIconThin as DigitalTachographIconThinSharp } from "../static/sharp/d.js";
import { DigitalTachographIconLight as DigitalTachographIconLightSharpDuotone, DigitalTachographIconRegular as DigitalTachographIconRegularSharpDuotone, DigitalTachographIconSolid as DigitalTachographIconSolidSharpDuotone, DigitalTachographIconThin as DigitalTachographIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DigitalTachographIconLightClassic,
    "regular": DigitalTachographIconRegularClassic,
    "solid": DigitalTachographIconSolidClassic,
    "thin": DigitalTachographIconThinClassic,
  },
  "duotone": {
    "default": DigitalTachographIconDefaultDuotone,
    "light": DigitalTachographIconLightDuotone,
    "regular": DigitalTachographIconRegularDuotone,
    "thin": DigitalTachographIconThinDuotone,
  },
  "sharp": {
    "light": DigitalTachographIconLightSharp,
    "regular": DigitalTachographIconRegularSharp,
    "solid": DigitalTachographIconSolidSharp,
    "thin": DigitalTachographIconThinSharp,
  },
  "sharp-duotone": {
    "light": DigitalTachographIconLightSharpDuotone,
    "regular": DigitalTachographIconRegularSharpDuotone,
    "solid": DigitalTachographIconSolidSharpDuotone,
    "thin": DigitalTachographIconThinSharpDuotone,
  },
};

export const DigitalTachographIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
