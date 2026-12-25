import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RocketIconLight as RocketIconLightClassic, RocketIconRegular as RocketIconRegularClassic, RocketIconSolid as RocketIconSolidClassic, RocketIconThin as RocketIconThinClassic } from "../static/classic/r.js";
import { RocketIconDefault as RocketIconDefaultDuotone, RocketIconLight as RocketIconLightDuotone, RocketIconRegular as RocketIconRegularDuotone, RocketIconThin as RocketIconThinDuotone } from "../static/duotone/r.js";
import { RocketIconRegular as RocketIconRegularPixel } from "../static/pixel/r.js";
import { RocketIconLight as RocketIconLightSharp, RocketIconRegular as RocketIconRegularSharp, RocketIconSolid as RocketIconSolidSharp, RocketIconThin as RocketIconThinSharp } from "../static/sharp/r.js";
import { RocketIconLight as RocketIconLightSharpDuotone, RocketIconRegular as RocketIconRegularSharpDuotone, RocketIconSolid as RocketIconSolidSharpDuotone, RocketIconThin as RocketIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RocketIconLightClassic,
    "regular": RocketIconRegularClassic,
    "solid": RocketIconSolidClassic,
    "thin": RocketIconThinClassic,
  },
  "duotone": {
    "default": RocketIconDefaultDuotone,
    "light": RocketIconLightDuotone,
    "regular": RocketIconRegularDuotone,
    "thin": RocketIconThinDuotone,
  },
  "pixel": {
    "regular": RocketIconRegularPixel,
  },
  "sharp": {
    "light": RocketIconLightSharp,
    "regular": RocketIconRegularSharp,
    "solid": RocketIconSolidSharp,
    "thin": RocketIconThinSharp,
  },
  "sharp-duotone": {
    "light": RocketIconLightSharpDuotone,
    "regular": RocketIconRegularSharpDuotone,
    "solid": RocketIconSolidSharpDuotone,
    "thin": RocketIconThinSharpDuotone,
  },
};

export const RocketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
