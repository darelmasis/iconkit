import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarcodeScanIconLight as BarcodeScanIconLightClassic, BarcodeScanIconRegular as BarcodeScanIconRegularClassic, BarcodeScanIconSolid as BarcodeScanIconSolidClassic, BarcodeScanIconThin as BarcodeScanIconThinClassic } from "../static/classic/b.js";
import { BarcodeScanIconDefault as BarcodeScanIconDefaultDuotone, BarcodeScanIconLight as BarcodeScanIconLightDuotone, BarcodeScanIconRegular as BarcodeScanIconRegularDuotone, BarcodeScanIconThin as BarcodeScanIconThinDuotone } from "../static/duotone/b.js";
import { BarcodeScanIconLight as BarcodeScanIconLightSharp, BarcodeScanIconRegular as BarcodeScanIconRegularSharp, BarcodeScanIconSolid as BarcodeScanIconSolidSharp, BarcodeScanIconThin as BarcodeScanIconThinSharp } from "../static/sharp/b.js";
import { BarcodeScanIconLight as BarcodeScanIconLightSharpDuotone, BarcodeScanIconRegular as BarcodeScanIconRegularSharpDuotone, BarcodeScanIconSolid as BarcodeScanIconSolidSharpDuotone, BarcodeScanIconThin as BarcodeScanIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarcodeScanIconLightClassic,
    "regular": BarcodeScanIconRegularClassic,
    "solid": BarcodeScanIconSolidClassic,
    "thin": BarcodeScanIconThinClassic,
  },
  "duotone": {
    "default": BarcodeScanIconDefaultDuotone,
    "light": BarcodeScanIconLightDuotone,
    "regular": BarcodeScanIconRegularDuotone,
    "thin": BarcodeScanIconThinDuotone,
  },
  "sharp": {
    "light": BarcodeScanIconLightSharp,
    "regular": BarcodeScanIconRegularSharp,
    "solid": BarcodeScanIconSolidSharp,
    "thin": BarcodeScanIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarcodeScanIconLightSharpDuotone,
    "regular": BarcodeScanIconRegularSharpDuotone,
    "solid": BarcodeScanIconSolidSharpDuotone,
    "thin": BarcodeScanIconThinSharpDuotone,
  },
};

export const BarcodeScanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
