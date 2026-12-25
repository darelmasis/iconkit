import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandMiddleFingerIconLight as HandMiddleFingerIconLightClassic, HandMiddleFingerIconRegular as HandMiddleFingerIconRegularClassic, HandMiddleFingerIconSolid as HandMiddleFingerIconSolidClassic, HandMiddleFingerIconThin as HandMiddleFingerIconThinClassic } from "../static/classic/h.js";
import { HandMiddleFingerIconLight as HandMiddleFingerIconLightDuotone, HandMiddleFingerIconRegular as HandMiddleFingerIconRegularDuotone, HandMiddleFingerIconThin as HandMiddleFingerIconThinDuotone } from "../static/duotone/h.js";
import { HandMiddleFingerIconLight as HandMiddleFingerIconLightSharp, HandMiddleFingerIconRegular as HandMiddleFingerIconRegularSharp, HandMiddleFingerIconSolid as HandMiddleFingerIconSolidSharp, HandMiddleFingerIconThin as HandMiddleFingerIconThinSharp } from "../static/sharp/h.js";
import { HandMiddleFingerIconLight as HandMiddleFingerIconLightSharpDuotone, HandMiddleFingerIconRegular as HandMiddleFingerIconRegularSharpDuotone, HandMiddleFingerIconThin as HandMiddleFingerIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandMiddleFingerIconLightClassic,
    "regular": HandMiddleFingerIconRegularClassic,
    "solid": HandMiddleFingerIconSolidClassic,
    "thin": HandMiddleFingerIconThinClassic,
  },
  "duotone": {
    "light": HandMiddleFingerIconLightDuotone,
    "regular": HandMiddleFingerIconRegularDuotone,
    "thin": HandMiddleFingerIconThinDuotone,
  },
  "sharp": {
    "light": HandMiddleFingerIconLightSharp,
    "regular": HandMiddleFingerIconRegularSharp,
    "solid": HandMiddleFingerIconSolidSharp,
    "thin": HandMiddleFingerIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandMiddleFingerIconLightSharpDuotone,
    "regular": HandMiddleFingerIconRegularSharpDuotone,
    "thin": HandMiddleFingerIconThinSharpDuotone,
  },
};

export const HandMiddleFingerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
