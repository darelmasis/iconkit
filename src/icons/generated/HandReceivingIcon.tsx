import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandReceivingIconLight as HandReceivingIconLightClassic, HandReceivingIconRegular as HandReceivingIconRegularClassic, HandReceivingIconSolid as HandReceivingIconSolidClassic, HandReceivingIconThin as HandReceivingIconThinClassic } from "../static/classic/h.js";
import { HandReceivingIconDefault as HandReceivingIconDefaultDuotone, HandReceivingIconLight as HandReceivingIconLightDuotone, HandReceivingIconRegular as HandReceivingIconRegularDuotone, HandReceivingIconThin as HandReceivingIconThinDuotone } from "../static/duotone/h.js";
import { HandReceivingIconLight as HandReceivingIconLightSharp, HandReceivingIconRegular as HandReceivingIconRegularSharp, HandReceivingIconSolid as HandReceivingIconSolidSharp, HandReceivingIconThin as HandReceivingIconThinSharp } from "../static/sharp/h.js";
import { HandReceivingIconLight as HandReceivingIconLightSharpDuotone, HandReceivingIconRegular as HandReceivingIconRegularSharpDuotone, HandReceivingIconSolid as HandReceivingIconSolidSharpDuotone, HandReceivingIconThin as HandReceivingIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandReceivingIconLightClassic,
    "regular": HandReceivingIconRegularClassic,
    "solid": HandReceivingIconSolidClassic,
    "thin": HandReceivingIconThinClassic,
  },
  "duotone": {
    "default": HandReceivingIconDefaultDuotone,
    "light": HandReceivingIconLightDuotone,
    "regular": HandReceivingIconRegularDuotone,
    "thin": HandReceivingIconThinDuotone,
  },
  "sharp": {
    "light": HandReceivingIconLightSharp,
    "regular": HandReceivingIconRegularSharp,
    "solid": HandReceivingIconSolidSharp,
    "thin": HandReceivingIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandReceivingIconLightSharpDuotone,
    "regular": HandReceivingIconRegularSharpDuotone,
    "solid": HandReceivingIconSolidSharpDuotone,
    "thin": HandReceivingIconThinSharpDuotone,
  },
};

export const HandReceivingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
