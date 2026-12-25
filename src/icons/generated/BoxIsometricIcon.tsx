import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxIsometricIconLight as BoxIsometricIconLightClassic, BoxIsometricIconRegular as BoxIsometricIconRegularClassic, BoxIsometricIconSolid as BoxIsometricIconSolidClassic, BoxIsometricIconThin as BoxIsometricIconThinClassic } from "../static/classic/b.js";
import { BoxIsometricIconDefault as BoxIsometricIconDefaultDuotone, BoxIsometricIconLight as BoxIsometricIconLightDuotone, BoxIsometricIconRegular as BoxIsometricIconRegularDuotone, BoxIsometricIconThin as BoxIsometricIconThinDuotone } from "../static/duotone/b.js";
import { BoxIsometricIconLight as BoxIsometricIconLightSharp, BoxIsometricIconRegular as BoxIsometricIconRegularSharp, BoxIsometricIconSolid as BoxIsometricIconSolidSharp, BoxIsometricIconThin as BoxIsometricIconThinSharp } from "../static/sharp/b.js";
import { BoxIsometricIconLight as BoxIsometricIconLightSharpDuotone, BoxIsometricIconRegular as BoxIsometricIconRegularSharpDuotone, BoxIsometricIconSolid as BoxIsometricIconSolidSharpDuotone, BoxIsometricIconThin as BoxIsometricIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxIsometricIconLightClassic,
    "regular": BoxIsometricIconRegularClassic,
    "solid": BoxIsometricIconSolidClassic,
    "thin": BoxIsometricIconThinClassic,
  },
  "duotone": {
    "default": BoxIsometricIconDefaultDuotone,
    "light": BoxIsometricIconLightDuotone,
    "regular": BoxIsometricIconRegularDuotone,
    "thin": BoxIsometricIconThinDuotone,
  },
  "sharp": {
    "light": BoxIsometricIconLightSharp,
    "regular": BoxIsometricIconRegularSharp,
    "solid": BoxIsometricIconSolidSharp,
    "thin": BoxIsometricIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxIsometricIconLightSharpDuotone,
    "regular": BoxIsometricIconRegularSharpDuotone,
    "solid": BoxIsometricIconSolidSharpDuotone,
    "thin": BoxIsometricIconThinSharpDuotone,
  },
};

export const BoxIsometricIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
