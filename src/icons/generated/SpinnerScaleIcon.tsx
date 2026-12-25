import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SpinnerScaleIconLight as SpinnerScaleIconLightClassic, SpinnerScaleIconRegular as SpinnerScaleIconRegularClassic, SpinnerScaleIconSolid as SpinnerScaleIconSolidClassic, SpinnerScaleIconThin as SpinnerScaleIconThinClassic } from "../static/classic/s.js";
import { SpinnerScaleIconDefault as SpinnerScaleIconDefaultDuotone, SpinnerScaleIconLight as SpinnerScaleIconLightDuotone, SpinnerScaleIconRegular as SpinnerScaleIconRegularDuotone, SpinnerScaleIconThin as SpinnerScaleIconThinDuotone } from "../static/duotone/s.js";
import { SpinnerScaleIconLight as SpinnerScaleIconLightSharp, SpinnerScaleIconRegular as SpinnerScaleIconRegularSharp, SpinnerScaleIconSolid as SpinnerScaleIconSolidSharp, SpinnerScaleIconThin as SpinnerScaleIconThinSharp } from "../static/sharp/s.js";
import { SpinnerScaleIconLight as SpinnerScaleIconLightSharpDuotone, SpinnerScaleIconRegular as SpinnerScaleIconRegularSharpDuotone, SpinnerScaleIconSolid as SpinnerScaleIconSolidSharpDuotone, SpinnerScaleIconThin as SpinnerScaleIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SpinnerScaleIconLightClassic,
    "regular": SpinnerScaleIconRegularClassic,
    "solid": SpinnerScaleIconSolidClassic,
    "thin": SpinnerScaleIconThinClassic,
  },
  "duotone": {
    "default": SpinnerScaleIconDefaultDuotone,
    "light": SpinnerScaleIconLightDuotone,
    "regular": SpinnerScaleIconRegularDuotone,
    "thin": SpinnerScaleIconThinDuotone,
  },
  "sharp": {
    "light": SpinnerScaleIconLightSharp,
    "regular": SpinnerScaleIconRegularSharp,
    "solid": SpinnerScaleIconSolidSharp,
    "thin": SpinnerScaleIconThinSharp,
  },
  "sharp-duotone": {
    "light": SpinnerScaleIconLightSharpDuotone,
    "regular": SpinnerScaleIconRegularSharpDuotone,
    "solid": SpinnerScaleIconSolidSharpDuotone,
    "thin": SpinnerScaleIconThinSharpDuotone,
  },
};

export const SpinnerScaleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
