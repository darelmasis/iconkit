import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScannerIconLight as ScannerIconLightClassic, ScannerIconRegular as ScannerIconRegularClassic, ScannerIconSolid as ScannerIconSolidClassic, ScannerIconThin as ScannerIconThinClassic } from "../static/classic/s.js";
import { ScannerIconDefault as ScannerIconDefaultDuotone, ScannerIconLight as ScannerIconLightDuotone, ScannerIconRegular as ScannerIconRegularDuotone, ScannerIconThin as ScannerIconThinDuotone } from "../static/duotone/s.js";
import { ScannerIconLight as ScannerIconLightSharp, ScannerIconRegular as ScannerIconRegularSharp, ScannerIconSolid as ScannerIconSolidSharp, ScannerIconThin as ScannerIconThinSharp } from "../static/sharp/s.js";
import { ScannerIconLight as ScannerIconLightSharpDuotone, ScannerIconRegular as ScannerIconRegularSharpDuotone, ScannerIconSolid as ScannerIconSolidSharpDuotone, ScannerIconThin as ScannerIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScannerIconLightClassic,
    "regular": ScannerIconRegularClassic,
    "solid": ScannerIconSolidClassic,
    "thin": ScannerIconThinClassic,
  },
  "duotone": {
    "default": ScannerIconDefaultDuotone,
    "light": ScannerIconLightDuotone,
    "regular": ScannerIconRegularDuotone,
    "thin": ScannerIconThinDuotone,
  },
  "sharp": {
    "light": ScannerIconLightSharp,
    "regular": ScannerIconRegularSharp,
    "solid": ScannerIconSolidSharp,
    "thin": ScannerIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScannerIconLightSharpDuotone,
    "regular": ScannerIconRegularSharpDuotone,
    "solid": ScannerIconSolidSharpDuotone,
    "thin": ScannerIconThinSharpDuotone,
  },
};

export const ScannerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
