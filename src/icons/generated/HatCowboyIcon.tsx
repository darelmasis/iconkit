import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HatCowboyIconLight as HatCowboyIconLightClassic, HatCowboyIconRegular as HatCowboyIconRegularClassic, HatCowboyIconSolid as HatCowboyIconSolidClassic, HatCowboyIconThin as HatCowboyIconThinClassic } from "../static/classic/h.js";
import { HatCowboyIconDefault as HatCowboyIconDefaultDuotone, HatCowboyIconLight as HatCowboyIconLightDuotone, HatCowboyIconRegular as HatCowboyIconRegularDuotone, HatCowboyIconThin as HatCowboyIconThinDuotone } from "../static/duotone/h.js";
import { HatCowboyIconLight as HatCowboyIconLightSharp, HatCowboyIconRegular as HatCowboyIconRegularSharp, HatCowboyIconSolid as HatCowboyIconSolidSharp, HatCowboyIconThin as HatCowboyIconThinSharp } from "../static/sharp/h.js";
import { HatCowboyIconLight as HatCowboyIconLightSharpDuotone, HatCowboyIconRegular as HatCowboyIconRegularSharpDuotone, HatCowboyIconSolid as HatCowboyIconSolidSharpDuotone, HatCowboyIconThin as HatCowboyIconThinSharpDuotone } from "../static/sharp-duotone/h.js";
import { HatCowboyIconSolid as HatCowboyIconSolidVellum } from "../static/vellum/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HatCowboyIconLightClassic,
    "regular": HatCowboyIconRegularClassic,
    "solid": HatCowboyIconSolidClassic,
    "thin": HatCowboyIconThinClassic,
  },
  "duotone": {
    "default": HatCowboyIconDefaultDuotone,
    "light": HatCowboyIconLightDuotone,
    "regular": HatCowboyIconRegularDuotone,
    "thin": HatCowboyIconThinDuotone,
  },
  "sharp": {
    "light": HatCowboyIconLightSharp,
    "regular": HatCowboyIconRegularSharp,
    "solid": HatCowboyIconSolidSharp,
    "thin": HatCowboyIconThinSharp,
  },
  "sharp-duotone": {
    "light": HatCowboyIconLightSharpDuotone,
    "regular": HatCowboyIconRegularSharpDuotone,
    "solid": HatCowboyIconSolidSharpDuotone,
    "thin": HatCowboyIconThinSharpDuotone,
  },
  "vellum": {
    "solid": HatCowboyIconSolidVellum,
  },
};

export const HatCowboyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
