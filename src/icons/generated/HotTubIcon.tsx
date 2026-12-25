import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HotTubIconLight as HotTubIconLightClassic, HotTubIconRegular as HotTubIconRegularClassic, HotTubIconSolid as HotTubIconSolidClassic, HotTubIconThin as HotTubIconThinClassic } from "../static/classic/h.js";
import { HotTubIconDefault as HotTubIconDefaultDuotone, HotTubIconLight as HotTubIconLightDuotone, HotTubIconRegular as HotTubIconRegularDuotone, HotTubIconThin as HotTubIconThinDuotone } from "../static/duotone/h.js";
import { HotTubIconLight as HotTubIconLightSharp, HotTubIconRegular as HotTubIconRegularSharp, HotTubIconSolid as HotTubIconSolidSharp, HotTubIconThin as HotTubIconThinSharp } from "../static/sharp/h.js";
import { HotTubIconLight as HotTubIconLightSharpDuotone, HotTubIconRegular as HotTubIconRegularSharpDuotone, HotTubIconSolid as HotTubIconSolidSharpDuotone, HotTubIconThin as HotTubIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HotTubIconLightClassic,
    "regular": HotTubIconRegularClassic,
    "solid": HotTubIconSolidClassic,
    "thin": HotTubIconThinClassic,
  },
  "duotone": {
    "default": HotTubIconDefaultDuotone,
    "light": HotTubIconLightDuotone,
    "regular": HotTubIconRegularDuotone,
    "thin": HotTubIconThinDuotone,
  },
  "sharp": {
    "light": HotTubIconLightSharp,
    "regular": HotTubIconRegularSharp,
    "solid": HotTubIconSolidSharp,
    "thin": HotTubIconThinSharp,
  },
  "sharp-duotone": {
    "light": HotTubIconLightSharpDuotone,
    "regular": HotTubIconRegularSharpDuotone,
    "solid": HotTubIconSolidSharpDuotone,
    "thin": HotTubIconThinSharpDuotone,
  },
};

export const HotTubIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
