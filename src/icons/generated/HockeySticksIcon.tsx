import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HockeySticksIconLight as HockeySticksIconLightClassic, HockeySticksIconRegular as HockeySticksIconRegularClassic, HockeySticksIconSolid as HockeySticksIconSolidClassic, HockeySticksIconThin as HockeySticksIconThinClassic } from "../static/classic/h.js";
import { HockeySticksIconDefault as HockeySticksIconDefaultDuotone, HockeySticksIconLight as HockeySticksIconLightDuotone, HockeySticksIconRegular as HockeySticksIconRegularDuotone, HockeySticksIconThin as HockeySticksIconThinDuotone } from "../static/duotone/h.js";
import { HockeySticksIconLight as HockeySticksIconLightSharp, HockeySticksIconRegular as HockeySticksIconRegularSharp, HockeySticksIconSolid as HockeySticksIconSolidSharp, HockeySticksIconThin as HockeySticksIconThinSharp } from "../static/sharp/h.js";
import { HockeySticksIconLight as HockeySticksIconLightSharpDuotone, HockeySticksIconRegular as HockeySticksIconRegularSharpDuotone, HockeySticksIconSolid as HockeySticksIconSolidSharpDuotone, HockeySticksIconThin as HockeySticksIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HockeySticksIconLightClassic,
    "regular": HockeySticksIconRegularClassic,
    "solid": HockeySticksIconSolidClassic,
    "thin": HockeySticksIconThinClassic,
  },
  "duotone": {
    "default": HockeySticksIconDefaultDuotone,
    "light": HockeySticksIconLightDuotone,
    "regular": HockeySticksIconRegularDuotone,
    "thin": HockeySticksIconThinDuotone,
  },
  "sharp": {
    "light": HockeySticksIconLightSharp,
    "regular": HockeySticksIconRegularSharp,
    "solid": HockeySticksIconSolidSharp,
    "thin": HockeySticksIconThinSharp,
  },
  "sharp-duotone": {
    "light": HockeySticksIconLightSharpDuotone,
    "regular": HockeySticksIconRegularSharpDuotone,
    "solid": HockeySticksIconSolidSharpDuotone,
    "thin": HockeySticksIconThinSharpDuotone,
  },
};

export const HockeySticksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
