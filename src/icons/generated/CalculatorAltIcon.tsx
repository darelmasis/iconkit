import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalculatorAltIconLight as CalculatorAltIconLightClassic, CalculatorAltIconRegular as CalculatorAltIconRegularClassic, CalculatorAltIconSolid as CalculatorAltIconSolidClassic, CalculatorAltIconThin as CalculatorAltIconThinClassic } from "../static/classic/c.js";
import { CalculatorAltIconDefault as CalculatorAltIconDefaultDuotone, CalculatorAltIconLight as CalculatorAltIconLightDuotone, CalculatorAltIconRegular as CalculatorAltIconRegularDuotone, CalculatorAltIconThin as CalculatorAltIconThinDuotone } from "../static/duotone/c.js";
import { CalculatorAltIconLight as CalculatorAltIconLightSharp, CalculatorAltIconRegular as CalculatorAltIconRegularSharp, CalculatorAltIconSolid as CalculatorAltIconSolidSharp, CalculatorAltIconThin as CalculatorAltIconThinSharp } from "../static/sharp/c.js";
import { CalculatorAltIconLight as CalculatorAltIconLightSharpDuotone, CalculatorAltIconRegular as CalculatorAltIconRegularSharpDuotone, CalculatorAltIconSolid as CalculatorAltIconSolidSharpDuotone, CalculatorAltIconThin as CalculatorAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalculatorAltIconLightClassic,
    "regular": CalculatorAltIconRegularClassic,
    "solid": CalculatorAltIconSolidClassic,
    "thin": CalculatorAltIconThinClassic,
  },
  "duotone": {
    "default": CalculatorAltIconDefaultDuotone,
    "light": CalculatorAltIconLightDuotone,
    "regular": CalculatorAltIconRegularDuotone,
    "thin": CalculatorAltIconThinDuotone,
  },
  "sharp": {
    "light": CalculatorAltIconLightSharp,
    "regular": CalculatorAltIconRegularSharp,
    "solid": CalculatorAltIconSolidSharp,
    "thin": CalculatorAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalculatorAltIconLightSharpDuotone,
    "regular": CalculatorAltIconRegularSharpDuotone,
    "solid": CalculatorAltIconSolidSharpDuotone,
    "thin": CalculatorAltIconThinSharpDuotone,
  },
};

export const CalculatorAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
