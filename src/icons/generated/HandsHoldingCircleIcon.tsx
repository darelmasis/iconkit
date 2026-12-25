import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandsHoldingCircleIconLight as HandsHoldingCircleIconLightClassic, HandsHoldingCircleIconRegular as HandsHoldingCircleIconRegularClassic, HandsHoldingCircleIconSolid as HandsHoldingCircleIconSolidClassic, HandsHoldingCircleIconThin as HandsHoldingCircleIconThinClassic } from "../static/classic/h.js";
import { HandsHoldingCircleIconDefault as HandsHoldingCircleIconDefaultDuotone, HandsHoldingCircleIconLight as HandsHoldingCircleIconLightDuotone, HandsHoldingCircleIconRegular as HandsHoldingCircleIconRegularDuotone, HandsHoldingCircleIconThin as HandsHoldingCircleIconThinDuotone } from "../static/duotone/h.js";
import { HandsHoldingCircleIconLight as HandsHoldingCircleIconLightSharp, HandsHoldingCircleIconRegular as HandsHoldingCircleIconRegularSharp, HandsHoldingCircleIconSolid as HandsHoldingCircleIconSolidSharp, HandsHoldingCircleIconThin as HandsHoldingCircleIconThinSharp } from "../static/sharp/h.js";
import { HandsHoldingCircleIconLight as HandsHoldingCircleIconLightSharpDuotone, HandsHoldingCircleIconRegular as HandsHoldingCircleIconRegularSharpDuotone, HandsHoldingCircleIconSolid as HandsHoldingCircleIconSolidSharpDuotone, HandsHoldingCircleIconThin as HandsHoldingCircleIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandsHoldingCircleIconLightClassic,
    "regular": HandsHoldingCircleIconRegularClassic,
    "solid": HandsHoldingCircleIconSolidClassic,
    "thin": HandsHoldingCircleIconThinClassic,
  },
  "duotone": {
    "default": HandsHoldingCircleIconDefaultDuotone,
    "light": HandsHoldingCircleIconLightDuotone,
    "regular": HandsHoldingCircleIconRegularDuotone,
    "thin": HandsHoldingCircleIconThinDuotone,
  },
  "sharp": {
    "light": HandsHoldingCircleIconLightSharp,
    "regular": HandsHoldingCircleIconRegularSharp,
    "solid": HandsHoldingCircleIconSolidSharp,
    "thin": HandsHoldingCircleIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandsHoldingCircleIconLightSharpDuotone,
    "regular": HandsHoldingCircleIconRegularSharpDuotone,
    "solid": HandsHoldingCircleIconSolidSharpDuotone,
    "thin": HandsHoldingCircleIconThinSharpDuotone,
  },
};

export const HandsHoldingCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
