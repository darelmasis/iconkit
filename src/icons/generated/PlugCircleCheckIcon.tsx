import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlugCircleCheckIconLight as PlugCircleCheckIconLightClassic, PlugCircleCheckIconRegular as PlugCircleCheckIconRegularClassic, PlugCircleCheckIconSolid as PlugCircleCheckIconSolidClassic, PlugCircleCheckIconThin as PlugCircleCheckIconThinClassic } from "../static/classic/p.js";
import { PlugCircleCheckIconDefault as PlugCircleCheckIconDefaultDuotone, PlugCircleCheckIconLight as PlugCircleCheckIconLightDuotone, PlugCircleCheckIconRegular as PlugCircleCheckIconRegularDuotone, PlugCircleCheckIconThin as PlugCircleCheckIconThinDuotone } from "../static/duotone/p.js";
import { PlugCircleCheckIconLight as PlugCircleCheckIconLightSharp, PlugCircleCheckIconRegular as PlugCircleCheckIconRegularSharp, PlugCircleCheckIconSolid as PlugCircleCheckIconSolidSharp, PlugCircleCheckIconThin as PlugCircleCheckIconThinSharp } from "../static/sharp/p.js";
import { PlugCircleCheckIconLight as PlugCircleCheckIconLightSharpDuotone, PlugCircleCheckIconRegular as PlugCircleCheckIconRegularSharpDuotone, PlugCircleCheckIconSolid as PlugCircleCheckIconSolidSharpDuotone, PlugCircleCheckIconThin as PlugCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlugCircleCheckIconLightClassic,
    "regular": PlugCircleCheckIconRegularClassic,
    "solid": PlugCircleCheckIconSolidClassic,
    "thin": PlugCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": PlugCircleCheckIconDefaultDuotone,
    "light": PlugCircleCheckIconLightDuotone,
    "regular": PlugCircleCheckIconRegularDuotone,
    "thin": PlugCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": PlugCircleCheckIconLightSharp,
    "regular": PlugCircleCheckIconRegularSharp,
    "solid": PlugCircleCheckIconSolidSharp,
    "thin": PlugCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlugCircleCheckIconLightSharpDuotone,
    "regular": PlugCircleCheckIconRegularSharpDuotone,
    "solid": PlugCircleCheckIconSolidSharpDuotone,
    "thin": PlugCircleCheckIconThinSharpDuotone,
  },
};

export const PlugCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
