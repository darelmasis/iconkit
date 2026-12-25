import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlugCircleMinusIconLight as PlugCircleMinusIconLightClassic, PlugCircleMinusIconRegular as PlugCircleMinusIconRegularClassic, PlugCircleMinusIconSolid as PlugCircleMinusIconSolidClassic, PlugCircleMinusIconThin as PlugCircleMinusIconThinClassic } from "../static/classic/p.js";
import { PlugCircleMinusIconDefault as PlugCircleMinusIconDefaultDuotone, PlugCircleMinusIconLight as PlugCircleMinusIconLightDuotone, PlugCircleMinusIconRegular as PlugCircleMinusIconRegularDuotone, PlugCircleMinusIconThin as PlugCircleMinusIconThinDuotone } from "../static/duotone/p.js";
import { PlugCircleMinusIconLight as PlugCircleMinusIconLightSharp, PlugCircleMinusIconRegular as PlugCircleMinusIconRegularSharp, PlugCircleMinusIconSolid as PlugCircleMinusIconSolidSharp, PlugCircleMinusIconThin as PlugCircleMinusIconThinSharp } from "../static/sharp/p.js";
import { PlugCircleMinusIconLight as PlugCircleMinusIconLightSharpDuotone, PlugCircleMinusIconRegular as PlugCircleMinusIconRegularSharpDuotone, PlugCircleMinusIconSolid as PlugCircleMinusIconSolidSharpDuotone, PlugCircleMinusIconThin as PlugCircleMinusIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlugCircleMinusIconLightClassic,
    "regular": PlugCircleMinusIconRegularClassic,
    "solid": PlugCircleMinusIconSolidClassic,
    "thin": PlugCircleMinusIconThinClassic,
  },
  "duotone": {
    "default": PlugCircleMinusIconDefaultDuotone,
    "light": PlugCircleMinusIconLightDuotone,
    "regular": PlugCircleMinusIconRegularDuotone,
    "thin": PlugCircleMinusIconThinDuotone,
  },
  "sharp": {
    "light": PlugCircleMinusIconLightSharp,
    "regular": PlugCircleMinusIconRegularSharp,
    "solid": PlugCircleMinusIconSolidSharp,
    "thin": PlugCircleMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlugCircleMinusIconLightSharpDuotone,
    "regular": PlugCircleMinusIconRegularSharpDuotone,
    "solid": PlugCircleMinusIconSolidSharpDuotone,
    "thin": PlugCircleMinusIconThinSharpDuotone,
  },
};

export const PlugCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
