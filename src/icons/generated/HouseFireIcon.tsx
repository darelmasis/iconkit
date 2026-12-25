import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseFireIconLight as HouseFireIconLightClassic, HouseFireIconRegular as HouseFireIconRegularClassic, HouseFireIconSolid as HouseFireIconSolidClassic, HouseFireIconThin as HouseFireIconThinClassic } from "../static/classic/h.js";
import { HouseFireIconDefault as HouseFireIconDefaultDuotone, HouseFireIconLight as HouseFireIconLightDuotone, HouseFireIconRegular as HouseFireIconRegularDuotone, HouseFireIconThin as HouseFireIconThinDuotone } from "../static/duotone/h.js";
import { HouseFireIconLight as HouseFireIconLightSharp, HouseFireIconRegular as HouseFireIconRegularSharp, HouseFireIconSolid as HouseFireIconSolidSharp, HouseFireIconThin as HouseFireIconThinSharp } from "../static/sharp/h.js";
import { HouseFireIconLight as HouseFireIconLightSharpDuotone, HouseFireIconRegular as HouseFireIconRegularSharpDuotone, HouseFireIconSolid as HouseFireIconSolidSharpDuotone, HouseFireIconThin as HouseFireIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseFireIconLightClassic,
    "regular": HouseFireIconRegularClassic,
    "solid": HouseFireIconSolidClassic,
    "thin": HouseFireIconThinClassic,
  },
  "duotone": {
    "default": HouseFireIconDefaultDuotone,
    "light": HouseFireIconLightDuotone,
    "regular": HouseFireIconRegularDuotone,
    "thin": HouseFireIconThinDuotone,
  },
  "sharp": {
    "light": HouseFireIconLightSharp,
    "regular": HouseFireIconRegularSharp,
    "solid": HouseFireIconSolidSharp,
    "thin": HouseFireIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseFireIconLightSharpDuotone,
    "regular": HouseFireIconRegularSharpDuotone,
    "solid": HouseFireIconSolidSharpDuotone,
    "thin": HouseFireIconThinSharpDuotone,
  },
};

export const HouseFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
