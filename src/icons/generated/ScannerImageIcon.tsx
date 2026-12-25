import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScannerImageIconLight as ScannerImageIconLightClassic, ScannerImageIconRegular as ScannerImageIconRegularClassic, ScannerImageIconSolid as ScannerImageIconSolidClassic, ScannerImageIconThin as ScannerImageIconThinClassic } from "../static/classic/s.js";
import { ScannerImageIconDefault as ScannerImageIconDefaultDuotone, ScannerImageIconLight as ScannerImageIconLightDuotone, ScannerImageIconRegular as ScannerImageIconRegularDuotone, ScannerImageIconThin as ScannerImageIconThinDuotone } from "../static/duotone/s.js";
import { ScannerImageIconLight as ScannerImageIconLightSharp, ScannerImageIconRegular as ScannerImageIconRegularSharp, ScannerImageIconSolid as ScannerImageIconSolidSharp, ScannerImageIconThin as ScannerImageIconThinSharp } from "../static/sharp/s.js";
import { ScannerImageIconLight as ScannerImageIconLightSharpDuotone, ScannerImageIconRegular as ScannerImageIconRegularSharpDuotone, ScannerImageIconSolid as ScannerImageIconSolidSharpDuotone, ScannerImageIconThin as ScannerImageIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScannerImageIconLightClassic,
    "regular": ScannerImageIconRegularClassic,
    "solid": ScannerImageIconSolidClassic,
    "thin": ScannerImageIconThinClassic,
  },
  "duotone": {
    "default": ScannerImageIconDefaultDuotone,
    "light": ScannerImageIconLightDuotone,
    "regular": ScannerImageIconRegularDuotone,
    "thin": ScannerImageIconThinDuotone,
  },
  "sharp": {
    "light": ScannerImageIconLightSharp,
    "regular": ScannerImageIconRegularSharp,
    "solid": ScannerImageIconSolidSharp,
    "thin": ScannerImageIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScannerImageIconLightSharpDuotone,
    "regular": ScannerImageIconRegularSharpDuotone,
    "solid": ScannerImageIconSolidSharpDuotone,
    "thin": ScannerImageIconThinSharpDuotone,
  },
};

export const ScannerImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
