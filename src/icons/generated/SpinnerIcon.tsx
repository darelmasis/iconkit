import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SpinnerIconLight as SpinnerIconLightClassic, SpinnerIconRegular as SpinnerIconRegularClassic, SpinnerIconSolid as SpinnerIconSolidClassic, SpinnerIconThin as SpinnerIconThinClassic } from "../static/classic/s.js";
import { SpinnerIconDefault as SpinnerIconDefaultDuotone, SpinnerIconLight as SpinnerIconLightDuotone, SpinnerIconRegular as SpinnerIconRegularDuotone, SpinnerIconThin as SpinnerIconThinDuotone } from "../static/duotone/s.js";
import { SpinnerIconLight as SpinnerIconLightSharp, SpinnerIconRegular as SpinnerIconRegularSharp, SpinnerIconSolid as SpinnerIconSolidSharp, SpinnerIconThin as SpinnerIconThinSharp } from "../static/sharp/s.js";
import { SpinnerIconLight as SpinnerIconLightSharpDuotone, SpinnerIconRegular as SpinnerIconRegularSharpDuotone, SpinnerIconSolid as SpinnerIconSolidSharpDuotone, SpinnerIconThin as SpinnerIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SpinnerIconLightClassic,
    "regular": SpinnerIconRegularClassic,
    "solid": SpinnerIconSolidClassic,
    "thin": SpinnerIconThinClassic,
  },
  "duotone": {
    "default": SpinnerIconDefaultDuotone,
    "light": SpinnerIconLightDuotone,
    "regular": SpinnerIconRegularDuotone,
    "thin": SpinnerIconThinDuotone,
  },
  "sharp": {
    "light": SpinnerIconLightSharp,
    "regular": SpinnerIconRegularSharp,
    "solid": SpinnerIconSolidSharp,
    "thin": SpinnerIconThinSharp,
  },
  "sharp-duotone": {
    "light": SpinnerIconLightSharpDuotone,
    "regular": SpinnerIconRegularSharpDuotone,
    "solid": SpinnerIconSolidSharpDuotone,
    "thin": SpinnerIconThinSharpDuotone,
  },
};

export const SpinnerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
