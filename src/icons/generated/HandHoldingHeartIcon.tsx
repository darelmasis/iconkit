import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandHoldingHeartIconLight as HandHoldingHeartIconLightClassic, HandHoldingHeartIconRegular as HandHoldingHeartIconRegularClassic, HandHoldingHeartIconSolid as HandHoldingHeartIconSolidClassic, HandHoldingHeartIconThin as HandHoldingHeartIconThinClassic } from "../static/classic/h.js";
import { HandHoldingHeartIconDefault as HandHoldingHeartIconDefaultDuotone, HandHoldingHeartIconLight as HandHoldingHeartIconLightDuotone, HandHoldingHeartIconRegular as HandHoldingHeartIconRegularDuotone, HandHoldingHeartIconThin as HandHoldingHeartIconThinDuotone } from "../static/duotone/h.js";
import { HandHoldingHeartIconLight as HandHoldingHeartIconLightSharp, HandHoldingHeartIconRegular as HandHoldingHeartIconRegularSharp, HandHoldingHeartIconSolid as HandHoldingHeartIconSolidSharp, HandHoldingHeartIconThin as HandHoldingHeartIconThinSharp } from "../static/sharp/h.js";
import { HandHoldingHeartIconLight as HandHoldingHeartIconLightSharpDuotone, HandHoldingHeartIconRegular as HandHoldingHeartIconRegularSharpDuotone, HandHoldingHeartIconSolid as HandHoldingHeartIconSolidSharpDuotone, HandHoldingHeartIconThin as HandHoldingHeartIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandHoldingHeartIconLightClassic,
    "regular": HandHoldingHeartIconRegularClassic,
    "solid": HandHoldingHeartIconSolidClassic,
    "thin": HandHoldingHeartIconThinClassic,
  },
  "duotone": {
    "default": HandHoldingHeartIconDefaultDuotone,
    "light": HandHoldingHeartIconLightDuotone,
    "regular": HandHoldingHeartIconRegularDuotone,
    "thin": HandHoldingHeartIconThinDuotone,
  },
  "sharp": {
    "light": HandHoldingHeartIconLightSharp,
    "regular": HandHoldingHeartIconRegularSharp,
    "solid": HandHoldingHeartIconSolidSharp,
    "thin": HandHoldingHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandHoldingHeartIconLightSharpDuotone,
    "regular": HandHoldingHeartIconRegularSharpDuotone,
    "solid": HandHoldingHeartIconSolidSharpDuotone,
    "thin": HandHoldingHeartIconThinSharpDuotone,
  },
};

export const HandHoldingHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
