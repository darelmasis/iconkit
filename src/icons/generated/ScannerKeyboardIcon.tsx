import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScannerKeyboardIconLight as ScannerKeyboardIconLightClassic, ScannerKeyboardIconRegular as ScannerKeyboardIconRegularClassic, ScannerKeyboardIconSolid as ScannerKeyboardIconSolidClassic, ScannerKeyboardIconThin as ScannerKeyboardIconThinClassic } from "../static/classic/s.js";
import { ScannerKeyboardIconDefault as ScannerKeyboardIconDefaultDuotone, ScannerKeyboardIconLight as ScannerKeyboardIconLightDuotone, ScannerKeyboardIconRegular as ScannerKeyboardIconRegularDuotone, ScannerKeyboardIconThin as ScannerKeyboardIconThinDuotone } from "../static/duotone/s.js";
import { ScannerKeyboardIconLight as ScannerKeyboardIconLightSharp, ScannerKeyboardIconRegular as ScannerKeyboardIconRegularSharp, ScannerKeyboardIconSolid as ScannerKeyboardIconSolidSharp, ScannerKeyboardIconThin as ScannerKeyboardIconThinSharp } from "../static/sharp/s.js";
import { ScannerKeyboardIconLight as ScannerKeyboardIconLightSharpDuotone, ScannerKeyboardIconRegular as ScannerKeyboardIconRegularSharpDuotone, ScannerKeyboardIconSolid as ScannerKeyboardIconSolidSharpDuotone, ScannerKeyboardIconThin as ScannerKeyboardIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScannerKeyboardIconLightClassic,
    "regular": ScannerKeyboardIconRegularClassic,
    "solid": ScannerKeyboardIconSolidClassic,
    "thin": ScannerKeyboardIconThinClassic,
  },
  "duotone": {
    "default": ScannerKeyboardIconDefaultDuotone,
    "light": ScannerKeyboardIconLightDuotone,
    "regular": ScannerKeyboardIconRegularDuotone,
    "thin": ScannerKeyboardIconThinDuotone,
  },
  "sharp": {
    "light": ScannerKeyboardIconLightSharp,
    "regular": ScannerKeyboardIconRegularSharp,
    "solid": ScannerKeyboardIconSolidSharp,
    "thin": ScannerKeyboardIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScannerKeyboardIconLightSharpDuotone,
    "regular": ScannerKeyboardIconRegularSharpDuotone,
    "solid": ScannerKeyboardIconSolidSharpDuotone,
    "thin": ScannerKeyboardIconThinSharpDuotone,
  },
};

export const ScannerKeyboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
