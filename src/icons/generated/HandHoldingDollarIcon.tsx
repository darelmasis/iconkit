import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandHoldingDollarIconLight as HandHoldingDollarIconLightClassic, HandHoldingDollarIconRegular as HandHoldingDollarIconRegularClassic, HandHoldingDollarIconSolid as HandHoldingDollarIconSolidClassic, HandHoldingDollarIconThin as HandHoldingDollarIconThinClassic } from "../static/classic/h.js";
import { HandHoldingDollarIconDefault as HandHoldingDollarIconDefaultDuotone, HandHoldingDollarIconLight as HandHoldingDollarIconLightDuotone, HandHoldingDollarIconRegular as HandHoldingDollarIconRegularDuotone, HandHoldingDollarIconThin as HandHoldingDollarIconThinDuotone } from "../static/duotone/h.js";
import { HandHoldingDollarIconLight as HandHoldingDollarIconLightSharp, HandHoldingDollarIconRegular as HandHoldingDollarIconRegularSharp, HandHoldingDollarIconSolid as HandHoldingDollarIconSolidSharp, HandHoldingDollarIconThin as HandHoldingDollarIconThinSharp } from "../static/sharp/h.js";
import { HandHoldingDollarIconLight as HandHoldingDollarIconLightSharpDuotone, HandHoldingDollarIconRegular as HandHoldingDollarIconRegularSharpDuotone, HandHoldingDollarIconSolid as HandHoldingDollarIconSolidSharpDuotone, HandHoldingDollarIconThin as HandHoldingDollarIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandHoldingDollarIconLightClassic,
    "regular": HandHoldingDollarIconRegularClassic,
    "solid": HandHoldingDollarIconSolidClassic,
    "thin": HandHoldingDollarIconThinClassic,
  },
  "duotone": {
    "default": HandHoldingDollarIconDefaultDuotone,
    "light": HandHoldingDollarIconLightDuotone,
    "regular": HandHoldingDollarIconRegularDuotone,
    "thin": HandHoldingDollarIconThinDuotone,
  },
  "sharp": {
    "light": HandHoldingDollarIconLightSharp,
    "regular": HandHoldingDollarIconRegularSharp,
    "solid": HandHoldingDollarIconSolidSharp,
    "thin": HandHoldingDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandHoldingDollarIconLightSharpDuotone,
    "regular": HandHoldingDollarIconRegularSharpDuotone,
    "solid": HandHoldingDollarIconSolidSharpDuotone,
    "thin": HandHoldingDollarIconThinSharpDuotone,
  },
};

export const HandHoldingDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
