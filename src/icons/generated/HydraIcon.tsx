import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HydraIconLight as HydraIconLightClassic, HydraIconRegular as HydraIconRegularClassic, HydraIconSolid as HydraIconSolidClassic, HydraIconThin as HydraIconThinClassic } from "../static/classic/h.js";
import { HydraIconDefault as HydraIconDefaultDuotone, HydraIconLight as HydraIconLightDuotone, HydraIconRegular as HydraIconRegularDuotone, HydraIconThin as HydraIconThinDuotone } from "../static/duotone/h.js";
import { HydraIconLight as HydraIconLightSharp, HydraIconRegular as HydraIconRegularSharp, HydraIconSolid as HydraIconSolidSharp, HydraIconThin as HydraIconThinSharp } from "../static/sharp/h.js";
import { HydraIconLight as HydraIconLightSharpDuotone, HydraIconRegular as HydraIconRegularSharpDuotone, HydraIconSolid as HydraIconSolidSharpDuotone, HydraIconThin as HydraIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HydraIconLightClassic,
    "regular": HydraIconRegularClassic,
    "solid": HydraIconSolidClassic,
    "thin": HydraIconThinClassic,
  },
  "duotone": {
    "default": HydraIconDefaultDuotone,
    "light": HydraIconLightDuotone,
    "regular": HydraIconRegularDuotone,
    "thin": HydraIconThinDuotone,
  },
  "sharp": {
    "light": HydraIconLightSharp,
    "regular": HydraIconRegularSharp,
    "solid": HydraIconSolidSharp,
    "thin": HydraIconThinSharp,
  },
  "sharp-duotone": {
    "light": HydraIconLightSharpDuotone,
    "regular": HydraIconRegularSharpDuotone,
    "solid": HydraIconSolidSharpDuotone,
    "thin": HydraIconThinSharpDuotone,
  },
};

export const HydraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
