import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ButterflyIconLight as ButterflyIconLightClassic, ButterflyIconRegular as ButterflyIconRegularClassic, ButterflyIconSolid as ButterflyIconSolidClassic, ButterflyIconThin as ButterflyIconThinClassic } from "../static/classic/b.js";
import { ButterflyIconLight as ButterflyIconLightDuotone, ButterflyIconRegular as ButterflyIconRegularDuotone, ButterflyIconThin as ButterflyIconThinDuotone } from "../static/duotone/b.js";
import { ButterflyIconLight as ButterflyIconLightSharp, ButterflyIconRegular as ButterflyIconRegularSharp, ButterflyIconSolid as ButterflyIconSolidSharp, ButterflyIconThin as ButterflyIconThinSharp } from "../static/sharp/b.js";
import { ButterflyIconLight as ButterflyIconLightSharpDuotone, ButterflyIconRegular as ButterflyIconRegularSharpDuotone, ButterflyIconThin as ButterflyIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { ButterflyIconSolid as ButterflyIconSolidVellum } from "../static/vellum/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ButterflyIconLightClassic,
    "regular": ButterflyIconRegularClassic,
    "solid": ButterflyIconSolidClassic,
    "thin": ButterflyIconThinClassic,
  },
  "duotone": {
    "light": ButterflyIconLightDuotone,
    "regular": ButterflyIconRegularDuotone,
    "thin": ButterflyIconThinDuotone,
  },
  "sharp": {
    "light": ButterflyIconLightSharp,
    "regular": ButterflyIconRegularSharp,
    "solid": ButterflyIconSolidSharp,
    "thin": ButterflyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ButterflyIconLightSharpDuotone,
    "regular": ButterflyIconRegularSharpDuotone,
    "thin": ButterflyIconThinSharpDuotone,
  },
  "vellum": {
    "solid": ButterflyIconSolidVellum,
  },
};

export const ButterflyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
