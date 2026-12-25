import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandHoldingBoxIconLight as HandHoldingBoxIconLightClassic, HandHoldingBoxIconRegular as HandHoldingBoxIconRegularClassic, HandHoldingBoxIconSolid as HandHoldingBoxIconSolidClassic, HandHoldingBoxIconThin as HandHoldingBoxIconThinClassic } from "../static/classic/h.js";
import { HandHoldingBoxIconDefault as HandHoldingBoxIconDefaultDuotone, HandHoldingBoxIconLight as HandHoldingBoxIconLightDuotone, HandHoldingBoxIconRegular as HandHoldingBoxIconRegularDuotone, HandHoldingBoxIconThin as HandHoldingBoxIconThinDuotone } from "../static/duotone/h.js";
import { HandHoldingBoxIconLight as HandHoldingBoxIconLightSharp, HandHoldingBoxIconRegular as HandHoldingBoxIconRegularSharp, HandHoldingBoxIconSolid as HandHoldingBoxIconSolidSharp, HandHoldingBoxIconThin as HandHoldingBoxIconThinSharp } from "../static/sharp/h.js";
import { HandHoldingBoxIconLight as HandHoldingBoxIconLightSharpDuotone, HandHoldingBoxIconRegular as HandHoldingBoxIconRegularSharpDuotone, HandHoldingBoxIconSolid as HandHoldingBoxIconSolidSharpDuotone, HandHoldingBoxIconThin as HandHoldingBoxIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandHoldingBoxIconLightClassic,
    "regular": HandHoldingBoxIconRegularClassic,
    "solid": HandHoldingBoxIconSolidClassic,
    "thin": HandHoldingBoxIconThinClassic,
  },
  "duotone": {
    "default": HandHoldingBoxIconDefaultDuotone,
    "light": HandHoldingBoxIconLightDuotone,
    "regular": HandHoldingBoxIconRegularDuotone,
    "thin": HandHoldingBoxIconThinDuotone,
  },
  "sharp": {
    "light": HandHoldingBoxIconLightSharp,
    "regular": HandHoldingBoxIconRegularSharp,
    "solid": HandHoldingBoxIconSolidSharp,
    "thin": HandHoldingBoxIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandHoldingBoxIconLightSharpDuotone,
    "regular": HandHoldingBoxIconRegularSharpDuotone,
    "solid": HandHoldingBoxIconSolidSharpDuotone,
    "thin": HandHoldingBoxIconThinSharpDuotone,
  },
};

export const HandHoldingBoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
