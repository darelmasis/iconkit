import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandHoldingCircleDollarIconLight as HandHoldingCircleDollarIconLightClassic, HandHoldingCircleDollarIconRegular as HandHoldingCircleDollarIconRegularClassic, HandHoldingCircleDollarIconSolid as HandHoldingCircleDollarIconSolidClassic, HandHoldingCircleDollarIconThin as HandHoldingCircleDollarIconThinClassic } from "../static/classic/h.js";
import { HandHoldingCircleDollarIconDefault as HandHoldingCircleDollarIconDefaultDuotone, HandHoldingCircleDollarIconLight as HandHoldingCircleDollarIconLightDuotone, HandHoldingCircleDollarIconRegular as HandHoldingCircleDollarIconRegularDuotone, HandHoldingCircleDollarIconThin as HandHoldingCircleDollarIconThinDuotone } from "../static/duotone/h.js";
import { HandHoldingCircleDollarIconLight as HandHoldingCircleDollarIconLightSharp, HandHoldingCircleDollarIconRegular as HandHoldingCircleDollarIconRegularSharp, HandHoldingCircleDollarIconSolid as HandHoldingCircleDollarIconSolidSharp, HandHoldingCircleDollarIconThin as HandHoldingCircleDollarIconThinSharp } from "../static/sharp/h.js";
import { HandHoldingCircleDollarIconLight as HandHoldingCircleDollarIconLightSharpDuotone, HandHoldingCircleDollarIconRegular as HandHoldingCircleDollarIconRegularSharpDuotone, HandHoldingCircleDollarIconSolid as HandHoldingCircleDollarIconSolidSharpDuotone, HandHoldingCircleDollarIconThin as HandHoldingCircleDollarIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandHoldingCircleDollarIconLightClassic,
    "regular": HandHoldingCircleDollarIconRegularClassic,
    "solid": HandHoldingCircleDollarIconSolidClassic,
    "thin": HandHoldingCircleDollarIconThinClassic,
  },
  "duotone": {
    "default": HandHoldingCircleDollarIconDefaultDuotone,
    "light": HandHoldingCircleDollarIconLightDuotone,
    "regular": HandHoldingCircleDollarIconRegularDuotone,
    "thin": HandHoldingCircleDollarIconThinDuotone,
  },
  "sharp": {
    "light": HandHoldingCircleDollarIconLightSharp,
    "regular": HandHoldingCircleDollarIconRegularSharp,
    "solid": HandHoldingCircleDollarIconSolidSharp,
    "thin": HandHoldingCircleDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandHoldingCircleDollarIconLightSharpDuotone,
    "regular": HandHoldingCircleDollarIconRegularSharpDuotone,
    "solid": HandHoldingCircleDollarIconSolidSharpDuotone,
    "thin": HandHoldingCircleDollarIconThinSharpDuotone,
  },
};

export const HandHoldingCircleDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
