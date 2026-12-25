import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RainbowIconLight as RainbowIconLightClassic, RainbowIconRegular as RainbowIconRegularClassic, RainbowIconSolid as RainbowIconSolidClassic, RainbowIconThin as RainbowIconThinClassic } from "../static/classic/r.js";
import { RainbowIconDefault as RainbowIconDefaultDuotone, RainbowIconLight as RainbowIconLightDuotone, RainbowIconRegular as RainbowIconRegularDuotone, RainbowIconThin as RainbowIconThinDuotone } from "../static/duotone/r.js";
import { RainbowIconLight as RainbowIconLightSharp, RainbowIconRegular as RainbowIconRegularSharp, RainbowIconSolid as RainbowIconSolidSharp, RainbowIconThin as RainbowIconThinSharp } from "../static/sharp/r.js";
import { RainbowIconLight as RainbowIconLightSharpDuotone, RainbowIconRegular as RainbowIconRegularSharpDuotone, RainbowIconSolid as RainbowIconSolidSharpDuotone, RainbowIconThin as RainbowIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RainbowIconLightClassic,
    "regular": RainbowIconRegularClassic,
    "solid": RainbowIconSolidClassic,
    "thin": RainbowIconThinClassic,
  },
  "duotone": {
    "default": RainbowIconDefaultDuotone,
    "light": RainbowIconLightDuotone,
    "regular": RainbowIconRegularDuotone,
    "thin": RainbowIconThinDuotone,
  },
  "sharp": {
    "light": RainbowIconLightSharp,
    "regular": RainbowIconRegularSharp,
    "solid": RainbowIconSolidSharp,
    "thin": RainbowIconThinSharp,
  },
  "sharp-duotone": {
    "light": RainbowIconLightSharpDuotone,
    "regular": RainbowIconRegularSharpDuotone,
    "solid": RainbowIconSolidSharpDuotone,
    "thin": RainbowIconThinSharpDuotone,
  },
};

export const RainbowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
