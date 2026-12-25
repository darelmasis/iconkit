import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlorinSignIconLight as FlorinSignIconLightClassic, FlorinSignIconRegular as FlorinSignIconRegularClassic, FlorinSignIconSolid as FlorinSignIconSolidClassic, FlorinSignIconThin as FlorinSignIconThinClassic } from "../static/classic/f.js";
import { FlorinSignIconDefault as FlorinSignIconDefaultDuotone, FlorinSignIconLight as FlorinSignIconLightDuotone, FlorinSignIconRegular as FlorinSignIconRegularDuotone, FlorinSignIconThin as FlorinSignIconThinDuotone } from "../static/duotone/f.js";
import { FlorinSignIconLight as FlorinSignIconLightSharp, FlorinSignIconRegular as FlorinSignIconRegularSharp, FlorinSignIconSolid as FlorinSignIconSolidSharp, FlorinSignIconThin as FlorinSignIconThinSharp } from "../static/sharp/f.js";
import { FlorinSignIconLight as FlorinSignIconLightSharpDuotone, FlorinSignIconRegular as FlorinSignIconRegularSharpDuotone, FlorinSignIconSolid as FlorinSignIconSolidSharpDuotone, FlorinSignIconThin as FlorinSignIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlorinSignIconLightClassic,
    "regular": FlorinSignIconRegularClassic,
    "solid": FlorinSignIconSolidClassic,
    "thin": FlorinSignIconThinClassic,
  },
  "duotone": {
    "default": FlorinSignIconDefaultDuotone,
    "light": FlorinSignIconLightDuotone,
    "regular": FlorinSignIconRegularDuotone,
    "thin": FlorinSignIconThinDuotone,
  },
  "sharp": {
    "light": FlorinSignIconLightSharp,
    "regular": FlorinSignIconRegularSharp,
    "solid": FlorinSignIconSolidSharp,
    "thin": FlorinSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlorinSignIconLightSharpDuotone,
    "regular": FlorinSignIconRegularSharpDuotone,
    "solid": FlorinSignIconSolidSharpDuotone,
    "thin": FlorinSignIconThinSharpDuotone,
  },
};

export const FlorinSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
