import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RadiationIconLight as RadiationIconLightClassic, RadiationIconRegular as RadiationIconRegularClassic, RadiationIconSolid as RadiationIconSolidClassic, RadiationIconThin as RadiationIconThinClassic } from "../static/classic/r.js";
import { RadiationIconDefault as RadiationIconDefaultDuotone, RadiationIconLight as RadiationIconLightDuotone, RadiationIconRegular as RadiationIconRegularDuotone, RadiationIconThin as RadiationIconThinDuotone } from "../static/duotone/r.js";
import { RadiationIconLight as RadiationIconLightSharp, RadiationIconRegular as RadiationIconRegularSharp, RadiationIconSolid as RadiationIconSolidSharp, RadiationIconThin as RadiationIconThinSharp } from "../static/sharp/r.js";
import { RadiationIconLight as RadiationIconLightSharpDuotone, RadiationIconRegular as RadiationIconRegularSharpDuotone, RadiationIconSolid as RadiationIconSolidSharpDuotone, RadiationIconThin as RadiationIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RadiationIconLightClassic,
    "regular": RadiationIconRegularClassic,
    "solid": RadiationIconSolidClassic,
    "thin": RadiationIconThinClassic,
  },
  "duotone": {
    "default": RadiationIconDefaultDuotone,
    "light": RadiationIconLightDuotone,
    "regular": RadiationIconRegularDuotone,
    "thin": RadiationIconThinDuotone,
  },
  "sharp": {
    "light": RadiationIconLightSharp,
    "regular": RadiationIconRegularSharp,
    "solid": RadiationIconSolidSharp,
    "thin": RadiationIconThinSharp,
  },
  "sharp-duotone": {
    "light": RadiationIconLightSharpDuotone,
    "regular": RadiationIconRegularSharpDuotone,
    "solid": RadiationIconSolidSharpDuotone,
    "thin": RadiationIconThinSharpDuotone,
  },
};

export const RadiationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
