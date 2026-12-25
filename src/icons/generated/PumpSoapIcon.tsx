import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PumpSoapIconLight as PumpSoapIconLightClassic, PumpSoapIconRegular as PumpSoapIconRegularClassic, PumpSoapIconSolid as PumpSoapIconSolidClassic, PumpSoapIconThin as PumpSoapIconThinClassic } from "../static/classic/p.js";
import { PumpSoapIconDefault as PumpSoapIconDefaultDuotone, PumpSoapIconLight as PumpSoapIconLightDuotone, PumpSoapIconRegular as PumpSoapIconRegularDuotone, PumpSoapIconThin as PumpSoapIconThinDuotone } from "../static/duotone/p.js";
import { PumpSoapIconLight as PumpSoapIconLightSharp, PumpSoapIconRegular as PumpSoapIconRegularSharp, PumpSoapIconSolid as PumpSoapIconSolidSharp, PumpSoapIconThin as PumpSoapIconThinSharp } from "../static/sharp/p.js";
import { PumpSoapIconLight as PumpSoapIconLightSharpDuotone, PumpSoapIconRegular as PumpSoapIconRegularSharpDuotone, PumpSoapIconSolid as PumpSoapIconSolidSharpDuotone, PumpSoapIconThin as PumpSoapIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PumpSoapIconLightClassic,
    "regular": PumpSoapIconRegularClassic,
    "solid": PumpSoapIconSolidClassic,
    "thin": PumpSoapIconThinClassic,
  },
  "duotone": {
    "default": PumpSoapIconDefaultDuotone,
    "light": PumpSoapIconLightDuotone,
    "regular": PumpSoapIconRegularDuotone,
    "thin": PumpSoapIconThinDuotone,
  },
  "sharp": {
    "light": PumpSoapIconLightSharp,
    "regular": PumpSoapIconRegularSharp,
    "solid": PumpSoapIconSolidSharp,
    "thin": PumpSoapIconThinSharp,
  },
  "sharp-duotone": {
    "light": PumpSoapIconLightSharpDuotone,
    "regular": PumpSoapIconRegularSharpDuotone,
    "solid": PumpSoapIconSolidSharpDuotone,
    "thin": PumpSoapIconThinSharpDuotone,
  },
};

export const PumpSoapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
