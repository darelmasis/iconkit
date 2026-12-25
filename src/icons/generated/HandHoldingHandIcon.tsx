import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandHoldingHandIconLight as HandHoldingHandIconLightClassic, HandHoldingHandIconRegular as HandHoldingHandIconRegularClassic, HandHoldingHandIconSolid as HandHoldingHandIconSolidClassic, HandHoldingHandIconThin as HandHoldingHandIconThinClassic } from "../static/classic/h.js";
import { HandHoldingHandIconDefault as HandHoldingHandIconDefaultDuotone, HandHoldingHandIconLight as HandHoldingHandIconLightDuotone, HandHoldingHandIconRegular as HandHoldingHandIconRegularDuotone, HandHoldingHandIconThin as HandHoldingHandIconThinDuotone } from "../static/duotone/h.js";
import { HandHoldingHandIconLight as HandHoldingHandIconLightSharp, HandHoldingHandIconRegular as HandHoldingHandIconRegularSharp, HandHoldingHandIconSolid as HandHoldingHandIconSolidSharp, HandHoldingHandIconThin as HandHoldingHandIconThinSharp } from "../static/sharp/h.js";
import { HandHoldingHandIconLight as HandHoldingHandIconLightSharpDuotone, HandHoldingHandIconRegular as HandHoldingHandIconRegularSharpDuotone, HandHoldingHandIconSolid as HandHoldingHandIconSolidSharpDuotone, HandHoldingHandIconThin as HandHoldingHandIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandHoldingHandIconLightClassic,
    "regular": HandHoldingHandIconRegularClassic,
    "solid": HandHoldingHandIconSolidClassic,
    "thin": HandHoldingHandIconThinClassic,
  },
  "duotone": {
    "default": HandHoldingHandIconDefaultDuotone,
    "light": HandHoldingHandIconLightDuotone,
    "regular": HandHoldingHandIconRegularDuotone,
    "thin": HandHoldingHandIconThinDuotone,
  },
  "sharp": {
    "light": HandHoldingHandIconLightSharp,
    "regular": HandHoldingHandIconRegularSharp,
    "solid": HandHoldingHandIconSolidSharp,
    "thin": HandHoldingHandIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandHoldingHandIconLightSharpDuotone,
    "regular": HandHoldingHandIconRegularSharpDuotone,
    "solid": HandHoldingHandIconSolidSharpDuotone,
    "thin": HandHoldingHandIconThinSharpDuotone,
  },
};

export const HandHoldingHandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
