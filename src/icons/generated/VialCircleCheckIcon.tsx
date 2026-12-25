import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VialCircleCheckIconLight as VialCircleCheckIconLightClassic, VialCircleCheckIconRegular as VialCircleCheckIconRegularClassic, VialCircleCheckIconSolid as VialCircleCheckIconSolidClassic, VialCircleCheckIconThin as VialCircleCheckIconThinClassic } from "../static/classic/v.js";
import { VialCircleCheckIconDefault as VialCircleCheckIconDefaultDuotone, VialCircleCheckIconLight as VialCircleCheckIconLightDuotone, VialCircleCheckIconRegular as VialCircleCheckIconRegularDuotone, VialCircleCheckIconThin as VialCircleCheckIconThinDuotone } from "../static/duotone/v.js";
import { VialCircleCheckIconLight as VialCircleCheckIconLightSharp, VialCircleCheckIconRegular as VialCircleCheckIconRegularSharp, VialCircleCheckIconSolid as VialCircleCheckIconSolidSharp, VialCircleCheckIconThin as VialCircleCheckIconThinSharp } from "../static/sharp/v.js";
import { VialCircleCheckIconLight as VialCircleCheckIconLightSharpDuotone, VialCircleCheckIconRegular as VialCircleCheckIconRegularSharpDuotone, VialCircleCheckIconSolid as VialCircleCheckIconSolidSharpDuotone, VialCircleCheckIconThin as VialCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VialCircleCheckIconLightClassic,
    "regular": VialCircleCheckIconRegularClassic,
    "solid": VialCircleCheckIconSolidClassic,
    "thin": VialCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": VialCircleCheckIconDefaultDuotone,
    "light": VialCircleCheckIconLightDuotone,
    "regular": VialCircleCheckIconRegularDuotone,
    "thin": VialCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": VialCircleCheckIconLightSharp,
    "regular": VialCircleCheckIconRegularSharp,
    "solid": VialCircleCheckIconSolidSharp,
    "thin": VialCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": VialCircleCheckIconLightSharpDuotone,
    "regular": VialCircleCheckIconRegularSharpDuotone,
    "solid": VialCircleCheckIconSolidSharpDuotone,
    "thin": VialCircleCheckIconThinSharpDuotone,
  },
};

export const VialCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
