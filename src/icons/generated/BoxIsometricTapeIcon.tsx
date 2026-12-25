import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxIsometricTapeIconLight as BoxIsometricTapeIconLightClassic, BoxIsometricTapeIconRegular as BoxIsometricTapeIconRegularClassic, BoxIsometricTapeIconSolid as BoxIsometricTapeIconSolidClassic, BoxIsometricTapeIconThin as BoxIsometricTapeIconThinClassic } from "../static/classic/b.js";
import { BoxIsometricTapeIconDefault as BoxIsometricTapeIconDefaultDuotone, BoxIsometricTapeIconLight as BoxIsometricTapeIconLightDuotone, BoxIsometricTapeIconRegular as BoxIsometricTapeIconRegularDuotone, BoxIsometricTapeIconThin as BoxIsometricTapeIconThinDuotone } from "../static/duotone/b.js";
import { BoxIsometricTapeIconLight as BoxIsometricTapeIconLightSharp, BoxIsometricTapeIconRegular as BoxIsometricTapeIconRegularSharp, BoxIsometricTapeIconSolid as BoxIsometricTapeIconSolidSharp, BoxIsometricTapeIconThin as BoxIsometricTapeIconThinSharp } from "../static/sharp/b.js";
import { BoxIsometricTapeIconLight as BoxIsometricTapeIconLightSharpDuotone, BoxIsometricTapeIconRegular as BoxIsometricTapeIconRegularSharpDuotone, BoxIsometricTapeIconSolid as BoxIsometricTapeIconSolidSharpDuotone, BoxIsometricTapeIconThin as BoxIsometricTapeIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxIsometricTapeIconLightClassic,
    "regular": BoxIsometricTapeIconRegularClassic,
    "solid": BoxIsometricTapeIconSolidClassic,
    "thin": BoxIsometricTapeIconThinClassic,
  },
  "duotone": {
    "default": BoxIsometricTapeIconDefaultDuotone,
    "light": BoxIsometricTapeIconLightDuotone,
    "regular": BoxIsometricTapeIconRegularDuotone,
    "thin": BoxIsometricTapeIconThinDuotone,
  },
  "sharp": {
    "light": BoxIsometricTapeIconLightSharp,
    "regular": BoxIsometricTapeIconRegularSharp,
    "solid": BoxIsometricTapeIconSolidSharp,
    "thin": BoxIsometricTapeIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxIsometricTapeIconLightSharpDuotone,
    "regular": BoxIsometricTapeIconRegularSharpDuotone,
    "solid": BoxIsometricTapeIconSolidSharpDuotone,
    "thin": BoxIsometricTapeIconThinSharpDuotone,
  },
};

export const BoxIsometricTapeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
