import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SoapIconLight as SoapIconLightClassic, SoapIconRegular as SoapIconRegularClassic, SoapIconSolid as SoapIconSolidClassic, SoapIconThin as SoapIconThinClassic } from "../static/classic/s.js";
import { SoapIconDefault as SoapIconDefaultDuotone, SoapIconLight as SoapIconLightDuotone, SoapIconRegular as SoapIconRegularDuotone, SoapIconThin as SoapIconThinDuotone } from "../static/duotone/s.js";
import { SoapIconLight as SoapIconLightSharp, SoapIconRegular as SoapIconRegularSharp, SoapIconSolid as SoapIconSolidSharp, SoapIconThin as SoapIconThinSharp } from "../static/sharp/s.js";
import { SoapIconLight as SoapIconLightSharpDuotone, SoapIconRegular as SoapIconRegularSharpDuotone, SoapIconSolid as SoapIconSolidSharpDuotone, SoapIconThin as SoapIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SoapIconLightClassic,
    "regular": SoapIconRegularClassic,
    "solid": SoapIconSolidClassic,
    "thin": SoapIconThinClassic,
  },
  "duotone": {
    "default": SoapIconDefaultDuotone,
    "light": SoapIconLightDuotone,
    "regular": SoapIconRegularDuotone,
    "thin": SoapIconThinDuotone,
  },
  "sharp": {
    "light": SoapIconLightSharp,
    "regular": SoapIconRegularSharp,
    "solid": SoapIconSolidSharp,
    "thin": SoapIconThinSharp,
  },
  "sharp-duotone": {
    "light": SoapIconLightSharpDuotone,
    "regular": SoapIconRegularSharpDuotone,
    "solid": SoapIconSolidSharpDuotone,
    "thin": SoapIconThinSharpDuotone,
  },
};

export const SoapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
