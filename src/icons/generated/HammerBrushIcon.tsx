import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HammerBrushIconLight as HammerBrushIconLightClassic, HammerBrushIconRegular as HammerBrushIconRegularClassic, HammerBrushIconSolid as HammerBrushIconSolidClassic, HammerBrushIconThin as HammerBrushIconThinClassic } from "../static/classic/h.js";
import { HammerBrushIconDefault as HammerBrushIconDefaultDuotone, HammerBrushIconLight as HammerBrushIconLightDuotone, HammerBrushIconRegular as HammerBrushIconRegularDuotone, HammerBrushIconThin as HammerBrushIconThinDuotone } from "../static/duotone/h.js";
import { HammerBrushIconLight as HammerBrushIconLightSharp, HammerBrushIconRegular as HammerBrushIconRegularSharp, HammerBrushIconSolid as HammerBrushIconSolidSharp, HammerBrushIconThin as HammerBrushIconThinSharp } from "../static/sharp/h.js";
import { HammerBrushIconLight as HammerBrushIconLightSharpDuotone, HammerBrushIconRegular as HammerBrushIconRegularSharpDuotone, HammerBrushIconSolid as HammerBrushIconSolidSharpDuotone, HammerBrushIconThin as HammerBrushIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HammerBrushIconLightClassic,
    "regular": HammerBrushIconRegularClassic,
    "solid": HammerBrushIconSolidClassic,
    "thin": HammerBrushIconThinClassic,
  },
  "duotone": {
    "default": HammerBrushIconDefaultDuotone,
    "light": HammerBrushIconLightDuotone,
    "regular": HammerBrushIconRegularDuotone,
    "thin": HammerBrushIconThinDuotone,
  },
  "sharp": {
    "light": HammerBrushIconLightSharp,
    "regular": HammerBrushIconRegularSharp,
    "solid": HammerBrushIconSolidSharp,
    "thin": HammerBrushIconThinSharp,
  },
  "sharp-duotone": {
    "light": HammerBrushIconLightSharpDuotone,
    "regular": HammerBrushIconRegularSharpDuotone,
    "solid": HammerBrushIconSolidSharpDuotone,
    "thin": HammerBrushIconThinSharpDuotone,
  },
};

export const HammerBrushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
