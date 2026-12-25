import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleRupiahIconLight as CircleRupiahIconLightClassic, CircleRupiahIconRegular as CircleRupiahIconRegularClassic, CircleRupiahIconSolid as CircleRupiahIconSolidClassic, CircleRupiahIconThin as CircleRupiahIconThinClassic } from "../static/classic/c.js";
import { CircleRupiahIconDefault as CircleRupiahIconDefaultDuotone, CircleRupiahIconLight as CircleRupiahIconLightDuotone, CircleRupiahIconRegular as CircleRupiahIconRegularDuotone, CircleRupiahIconThin as CircleRupiahIconThinDuotone } from "../static/duotone/c.js";
import { CircleRupiahIconLight as CircleRupiahIconLightSharp, CircleRupiahIconRegular as CircleRupiahIconRegularSharp, CircleRupiahIconSolid as CircleRupiahIconSolidSharp, CircleRupiahIconThin as CircleRupiahIconThinSharp } from "../static/sharp/c.js";
import { CircleRupiahIconLight as CircleRupiahIconLightSharpDuotone, CircleRupiahIconRegular as CircleRupiahIconRegularSharpDuotone, CircleRupiahIconSolid as CircleRupiahIconSolidSharpDuotone, CircleRupiahIconThin as CircleRupiahIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleRupiahIconLightClassic,
    "regular": CircleRupiahIconRegularClassic,
    "solid": CircleRupiahIconSolidClassic,
    "thin": CircleRupiahIconThinClassic,
  },
  "duotone": {
    "default": CircleRupiahIconDefaultDuotone,
    "light": CircleRupiahIconLightDuotone,
    "regular": CircleRupiahIconRegularDuotone,
    "thin": CircleRupiahIconThinDuotone,
  },
  "sharp": {
    "light": CircleRupiahIconLightSharp,
    "regular": CircleRupiahIconRegularSharp,
    "solid": CircleRupiahIconSolidSharp,
    "thin": CircleRupiahIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleRupiahIconLightSharpDuotone,
    "regular": CircleRupiahIconRegularSharpDuotone,
    "solid": CircleRupiahIconSolidSharpDuotone,
    "thin": CircleRupiahIconThinSharpDuotone,
  },
};

export const CircleRupiahIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
