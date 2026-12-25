import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FingerprintIconLight as FingerprintIconLightClassic, FingerprintIconRegular as FingerprintIconRegularClassic, FingerprintIconSolid as FingerprintIconSolidClassic, FingerprintIconThin as FingerprintIconThinClassic } from "../static/classic/f.js";
import { FingerprintIconDefault as FingerprintIconDefaultDuotone, FingerprintIconLight as FingerprintIconLightDuotone, FingerprintIconRegular as FingerprintIconRegularDuotone, FingerprintIconThin as FingerprintIconThinDuotone } from "../static/duotone/f.js";
import { FingerprintIconLight as FingerprintIconLightSharp, FingerprintIconRegular as FingerprintIconRegularSharp, FingerprintIconSolid as FingerprintIconSolidSharp, FingerprintIconThin as FingerprintIconThinSharp } from "../static/sharp/f.js";
import { FingerprintIconLight as FingerprintIconLightSharpDuotone, FingerprintIconRegular as FingerprintIconRegularSharpDuotone, FingerprintIconSolid as FingerprintIconSolidSharpDuotone, FingerprintIconThin as FingerprintIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FingerprintIconLight as FingerprintIconLightThumbprint } from "../static/thumbprint/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FingerprintIconLightClassic,
    "regular": FingerprintIconRegularClassic,
    "solid": FingerprintIconSolidClassic,
    "thin": FingerprintIconThinClassic,
  },
  "duotone": {
    "default": FingerprintIconDefaultDuotone,
    "light": FingerprintIconLightDuotone,
    "regular": FingerprintIconRegularDuotone,
    "thin": FingerprintIconThinDuotone,
  },
  "sharp": {
    "light": FingerprintIconLightSharp,
    "regular": FingerprintIconRegularSharp,
    "solid": FingerprintIconSolidSharp,
    "thin": FingerprintIconThinSharp,
  },
  "sharp-duotone": {
    "light": FingerprintIconLightSharpDuotone,
    "regular": FingerprintIconRegularSharpDuotone,
    "solid": FingerprintIconSolidSharpDuotone,
    "thin": FingerprintIconThinSharpDuotone,
  },
  "thumbprint": {
    "light": FingerprintIconLightThumbprint,
  },
};

export const FingerprintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
