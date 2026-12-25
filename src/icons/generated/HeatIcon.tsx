import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeatIconLight as HeatIconLightClassic, HeatIconRegular as HeatIconRegularClassic, HeatIconSolid as HeatIconSolidClassic, HeatIconThin as HeatIconThinClassic } from "../static/classic/h.js";
import { HeatIconDefault as HeatIconDefaultDuotone, HeatIconLight as HeatIconLightDuotone, HeatIconRegular as HeatIconRegularDuotone, HeatIconThin as HeatIconThinDuotone } from "../static/duotone/h.js";
import { HeatIconLight as HeatIconLightSharp, HeatIconRegular as HeatIconRegularSharp, HeatIconSolid as HeatIconSolidSharp, HeatIconThin as HeatIconThinSharp } from "../static/sharp/h.js";
import { HeatIconLight as HeatIconLightSharpDuotone, HeatIconRegular as HeatIconRegularSharpDuotone, HeatIconSolid as HeatIconSolidSharpDuotone, HeatIconThin as HeatIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeatIconLightClassic,
    "regular": HeatIconRegularClassic,
    "solid": HeatIconSolidClassic,
    "thin": HeatIconThinClassic,
  },
  "duotone": {
    "default": HeatIconDefaultDuotone,
    "light": HeatIconLightDuotone,
    "regular": HeatIconRegularDuotone,
    "thin": HeatIconThinDuotone,
  },
  "sharp": {
    "light": HeatIconLightSharp,
    "regular": HeatIconRegularSharp,
    "solid": HeatIconSolidSharp,
    "thin": HeatIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeatIconLightSharpDuotone,
    "regular": HeatIconRegularSharpDuotone,
    "solid": HeatIconSolidSharpDuotone,
    "thin": HeatIconThinSharpDuotone,
  },
};

export const HeatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
