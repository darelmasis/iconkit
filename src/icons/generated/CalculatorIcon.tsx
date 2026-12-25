import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalculatorIconLight as CalculatorIconLightClassic, CalculatorIconRegular as CalculatorIconRegularClassic, CalculatorIconSolid as CalculatorIconSolidClassic, CalculatorIconThin as CalculatorIconThinClassic } from "../static/classic/c.js";
import { CalculatorIconDefault as CalculatorIconDefaultDuotone, CalculatorIconLight as CalculatorIconLightDuotone, CalculatorIconRegular as CalculatorIconRegularDuotone, CalculatorIconThin as CalculatorIconThinDuotone } from "../static/duotone/c.js";
import { CalculatorIconLight as CalculatorIconLightSharp, CalculatorIconRegular as CalculatorIconRegularSharp, CalculatorIconSolid as CalculatorIconSolidSharp, CalculatorIconThin as CalculatorIconThinSharp } from "../static/sharp/c.js";
import { CalculatorIconLight as CalculatorIconLightSharpDuotone, CalculatorIconRegular as CalculatorIconRegularSharpDuotone, CalculatorIconSolid as CalculatorIconSolidSharpDuotone, CalculatorIconThin as CalculatorIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalculatorIconLightClassic,
    "regular": CalculatorIconRegularClassic,
    "solid": CalculatorIconSolidClassic,
    "thin": CalculatorIconThinClassic,
  },
  "duotone": {
    "default": CalculatorIconDefaultDuotone,
    "light": CalculatorIconLightDuotone,
    "regular": CalculatorIconRegularDuotone,
    "thin": CalculatorIconThinDuotone,
  },
  "sharp": {
    "light": CalculatorIconLightSharp,
    "regular": CalculatorIconRegularSharp,
    "solid": CalculatorIconSolidSharp,
    "thin": CalculatorIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalculatorIconLightSharpDuotone,
    "regular": CalculatorIconRegularSharpDuotone,
    "solid": CalculatorIconSolidSharpDuotone,
    "thin": CalculatorIconThinSharpDuotone,
  },
};

export const CalculatorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
