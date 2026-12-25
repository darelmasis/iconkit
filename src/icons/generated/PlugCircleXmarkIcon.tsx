import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlugCircleXmarkIconLight as PlugCircleXmarkIconLightClassic, PlugCircleXmarkIconRegular as PlugCircleXmarkIconRegularClassic, PlugCircleXmarkIconSolid as PlugCircleXmarkIconSolidClassic, PlugCircleXmarkIconThin as PlugCircleXmarkIconThinClassic } from "../static/classic/p.js";
import { PlugCircleXmarkIconDefault as PlugCircleXmarkIconDefaultDuotone, PlugCircleXmarkIconLight as PlugCircleXmarkIconLightDuotone, PlugCircleXmarkIconRegular as PlugCircleXmarkIconRegularDuotone, PlugCircleXmarkIconThin as PlugCircleXmarkIconThinDuotone } from "../static/duotone/p.js";
import { PlugCircleXmarkIconLight as PlugCircleXmarkIconLightSharp, PlugCircleXmarkIconRegular as PlugCircleXmarkIconRegularSharp, PlugCircleXmarkIconSolid as PlugCircleXmarkIconSolidSharp, PlugCircleXmarkIconThin as PlugCircleXmarkIconThinSharp } from "../static/sharp/p.js";
import { PlugCircleXmarkIconLight as PlugCircleXmarkIconLightSharpDuotone, PlugCircleXmarkIconRegular as PlugCircleXmarkIconRegularSharpDuotone, PlugCircleXmarkIconSolid as PlugCircleXmarkIconSolidSharpDuotone, PlugCircleXmarkIconThin as PlugCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlugCircleXmarkIconLightClassic,
    "regular": PlugCircleXmarkIconRegularClassic,
    "solid": PlugCircleXmarkIconSolidClassic,
    "thin": PlugCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": PlugCircleXmarkIconDefaultDuotone,
    "light": PlugCircleXmarkIconLightDuotone,
    "regular": PlugCircleXmarkIconRegularDuotone,
    "thin": PlugCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": PlugCircleXmarkIconLightSharp,
    "regular": PlugCircleXmarkIconRegularSharp,
    "solid": PlugCircleXmarkIconSolidSharp,
    "thin": PlugCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlugCircleXmarkIconLightSharpDuotone,
    "regular": PlugCircleXmarkIconRegularSharpDuotone,
    "solid": PlugCircleXmarkIconSolidSharpDuotone,
    "thin": PlugCircleXmarkIconThinSharpDuotone,
  },
};

export const PlugCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
