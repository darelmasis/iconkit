import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandsHoldingDollarIconLight as HandsHoldingDollarIconLightClassic, HandsHoldingDollarIconRegular as HandsHoldingDollarIconRegularClassic, HandsHoldingDollarIconSolid as HandsHoldingDollarIconSolidClassic, HandsHoldingDollarIconThin as HandsHoldingDollarIconThinClassic } from "../static/classic/h.js";
import { HandsHoldingDollarIconDefault as HandsHoldingDollarIconDefaultDuotone, HandsHoldingDollarIconLight as HandsHoldingDollarIconLightDuotone, HandsHoldingDollarIconRegular as HandsHoldingDollarIconRegularDuotone, HandsHoldingDollarIconThin as HandsHoldingDollarIconThinDuotone } from "../static/duotone/h.js";
import { HandsHoldingDollarIconLight as HandsHoldingDollarIconLightSharp, HandsHoldingDollarIconRegular as HandsHoldingDollarIconRegularSharp, HandsHoldingDollarIconSolid as HandsHoldingDollarIconSolidSharp, HandsHoldingDollarIconThin as HandsHoldingDollarIconThinSharp } from "../static/sharp/h.js";
import { HandsHoldingDollarIconLight as HandsHoldingDollarIconLightSharpDuotone, HandsHoldingDollarIconRegular as HandsHoldingDollarIconRegularSharpDuotone, HandsHoldingDollarIconSolid as HandsHoldingDollarIconSolidSharpDuotone, HandsHoldingDollarIconThin as HandsHoldingDollarIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandsHoldingDollarIconLightClassic,
    "regular": HandsHoldingDollarIconRegularClassic,
    "solid": HandsHoldingDollarIconSolidClassic,
    "thin": HandsHoldingDollarIconThinClassic,
  },
  "duotone": {
    "default": HandsHoldingDollarIconDefaultDuotone,
    "light": HandsHoldingDollarIconLightDuotone,
    "regular": HandsHoldingDollarIconRegularDuotone,
    "thin": HandsHoldingDollarIconThinDuotone,
  },
  "sharp": {
    "light": HandsHoldingDollarIconLightSharp,
    "regular": HandsHoldingDollarIconRegularSharp,
    "solid": HandsHoldingDollarIconSolidSharp,
    "thin": HandsHoldingDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandsHoldingDollarIconLightSharpDuotone,
    "regular": HandsHoldingDollarIconRegularSharpDuotone,
    "solid": HandsHoldingDollarIconSolidSharpDuotone,
    "thin": HandsHoldingDollarIconThinSharpDuotone,
  },
};

export const HandsHoldingDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
