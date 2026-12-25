import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SpinnerThirdIconLight as SpinnerThirdIconLightClassic, SpinnerThirdIconRegular as SpinnerThirdIconRegularClassic, SpinnerThirdIconSolid as SpinnerThirdIconSolidClassic, SpinnerThirdIconThin as SpinnerThirdIconThinClassic } from "../static/classic/s.js";
import { SpinnerThirdIconDefault as SpinnerThirdIconDefaultDuotone, SpinnerThirdIconLight as SpinnerThirdIconLightDuotone, SpinnerThirdIconRegular as SpinnerThirdIconRegularDuotone, SpinnerThirdIconThin as SpinnerThirdIconThinDuotone } from "../static/duotone/s.js";
import { SpinnerThirdIconLight as SpinnerThirdIconLightSharp, SpinnerThirdIconRegular as SpinnerThirdIconRegularSharp, SpinnerThirdIconSolid as SpinnerThirdIconSolidSharp, SpinnerThirdIconThin as SpinnerThirdIconThinSharp } from "../static/sharp/s.js";
import { SpinnerThirdIconLight as SpinnerThirdIconLightSharpDuotone, SpinnerThirdIconRegular as SpinnerThirdIconRegularSharpDuotone, SpinnerThirdIconSolid as SpinnerThirdIconSolidSharpDuotone, SpinnerThirdIconThin as SpinnerThirdIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SpinnerThirdIconLightClassic,
    "regular": SpinnerThirdIconRegularClassic,
    "solid": SpinnerThirdIconSolidClassic,
    "thin": SpinnerThirdIconThinClassic,
  },
  "duotone": {
    "default": SpinnerThirdIconDefaultDuotone,
    "light": SpinnerThirdIconLightDuotone,
    "regular": SpinnerThirdIconRegularDuotone,
    "thin": SpinnerThirdIconThinDuotone,
  },
  "sharp": {
    "light": SpinnerThirdIconLightSharp,
    "regular": SpinnerThirdIconRegularSharp,
    "solid": SpinnerThirdIconSolidSharp,
    "thin": SpinnerThirdIconThinSharp,
  },
  "sharp-duotone": {
    "light": SpinnerThirdIconLightSharpDuotone,
    "regular": SpinnerThirdIconRegularSharpDuotone,
    "solid": SpinnerThirdIconSolidSharpDuotone,
    "thin": SpinnerThirdIconThinSharpDuotone,
  },
};

export const SpinnerThirdIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
