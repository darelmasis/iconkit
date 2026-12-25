import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandHoldingIconLight as HandHoldingIconLightClassic, HandHoldingIconRegular as HandHoldingIconRegularClassic, HandHoldingIconSolid as HandHoldingIconSolidClassic, HandHoldingIconThin as HandHoldingIconThinClassic } from "../static/classic/h.js";
import { HandHoldingIconLight as HandHoldingIconLightDuotone, HandHoldingIconRegular as HandHoldingIconRegularDuotone, HandHoldingIconThin as HandHoldingIconThinDuotone } from "../static/duotone/h.js";
import { HandHoldingIconLight as HandHoldingIconLightSharp, HandHoldingIconRegular as HandHoldingIconRegularSharp, HandHoldingIconSolid as HandHoldingIconSolidSharp, HandHoldingIconThin as HandHoldingIconThinSharp } from "../static/sharp/h.js";
import { HandHoldingIconLight as HandHoldingIconLightSharpDuotone, HandHoldingIconRegular as HandHoldingIconRegularSharpDuotone, HandHoldingIconThin as HandHoldingIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandHoldingIconLightClassic,
    "regular": HandHoldingIconRegularClassic,
    "solid": HandHoldingIconSolidClassic,
    "thin": HandHoldingIconThinClassic,
  },
  "duotone": {
    "light": HandHoldingIconLightDuotone,
    "regular": HandHoldingIconRegularDuotone,
    "thin": HandHoldingIconThinDuotone,
  },
  "sharp": {
    "light": HandHoldingIconLightSharp,
    "regular": HandHoldingIconRegularSharp,
    "solid": HandHoldingIconSolidSharp,
    "thin": HandHoldingIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandHoldingIconLightSharpDuotone,
    "regular": HandHoldingIconRegularSharpDuotone,
    "thin": HandHoldingIconThinSharpDuotone,
  },
};

export const HandHoldingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
