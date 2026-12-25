import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandsHoldingIconLight as HandsHoldingIconLightClassic, HandsHoldingIconRegular as HandsHoldingIconRegularClassic, HandsHoldingIconSolid as HandsHoldingIconSolidClassic, HandsHoldingIconThin as HandsHoldingIconThinClassic } from "../static/classic/h.js";
import { HandsHoldingIconLight as HandsHoldingIconLightDuotone, HandsHoldingIconRegular as HandsHoldingIconRegularDuotone, HandsHoldingIconThin as HandsHoldingIconThinDuotone } from "../static/duotone/h.js";
import { HandsHoldingIconLight as HandsHoldingIconLightSharp, HandsHoldingIconRegular as HandsHoldingIconRegularSharp, HandsHoldingIconSolid as HandsHoldingIconSolidSharp, HandsHoldingIconThin as HandsHoldingIconThinSharp } from "../static/sharp/h.js";
import { HandsHoldingIconLight as HandsHoldingIconLightSharpDuotone, HandsHoldingIconRegular as HandsHoldingIconRegularSharpDuotone, HandsHoldingIconThin as HandsHoldingIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandsHoldingIconLightClassic,
    "regular": HandsHoldingIconRegularClassic,
    "solid": HandsHoldingIconSolidClassic,
    "thin": HandsHoldingIconThinClassic,
  },
  "duotone": {
    "light": HandsHoldingIconLightDuotone,
    "regular": HandsHoldingIconRegularDuotone,
    "thin": HandsHoldingIconThinDuotone,
  },
  "sharp": {
    "light": HandsHoldingIconLightSharp,
    "regular": HandsHoldingIconRegularSharp,
    "solid": HandsHoldingIconSolidSharp,
    "thin": HandsHoldingIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandsHoldingIconLightSharpDuotone,
    "regular": HandsHoldingIconRegularSharpDuotone,
    "thin": HandsHoldingIconThinSharpDuotone,
  },
};

export const HandsHoldingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
