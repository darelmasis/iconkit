import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScannerTouchscreenIconLight as ScannerTouchscreenIconLightClassic, ScannerTouchscreenIconRegular as ScannerTouchscreenIconRegularClassic, ScannerTouchscreenIconSolid as ScannerTouchscreenIconSolidClassic, ScannerTouchscreenIconThin as ScannerTouchscreenIconThinClassic } from "../static/classic/s.js";
import { ScannerTouchscreenIconDefault as ScannerTouchscreenIconDefaultDuotone, ScannerTouchscreenIconLight as ScannerTouchscreenIconLightDuotone, ScannerTouchscreenIconRegular as ScannerTouchscreenIconRegularDuotone, ScannerTouchscreenIconThin as ScannerTouchscreenIconThinDuotone } from "../static/duotone/s.js";
import { ScannerTouchscreenIconLight as ScannerTouchscreenIconLightSharp, ScannerTouchscreenIconRegular as ScannerTouchscreenIconRegularSharp, ScannerTouchscreenIconSolid as ScannerTouchscreenIconSolidSharp, ScannerTouchscreenIconThin as ScannerTouchscreenIconThinSharp } from "../static/sharp/s.js";
import { ScannerTouchscreenIconLight as ScannerTouchscreenIconLightSharpDuotone, ScannerTouchscreenIconRegular as ScannerTouchscreenIconRegularSharpDuotone, ScannerTouchscreenIconSolid as ScannerTouchscreenIconSolidSharpDuotone, ScannerTouchscreenIconThin as ScannerTouchscreenIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScannerTouchscreenIconLightClassic,
    "regular": ScannerTouchscreenIconRegularClassic,
    "solid": ScannerTouchscreenIconSolidClassic,
    "thin": ScannerTouchscreenIconThinClassic,
  },
  "duotone": {
    "default": ScannerTouchscreenIconDefaultDuotone,
    "light": ScannerTouchscreenIconLightDuotone,
    "regular": ScannerTouchscreenIconRegularDuotone,
    "thin": ScannerTouchscreenIconThinDuotone,
  },
  "sharp": {
    "light": ScannerTouchscreenIconLightSharp,
    "regular": ScannerTouchscreenIconRegularSharp,
    "solid": ScannerTouchscreenIconSolidSharp,
    "thin": ScannerTouchscreenIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScannerTouchscreenIconLightSharpDuotone,
    "regular": ScannerTouchscreenIconRegularSharpDuotone,
    "solid": ScannerTouchscreenIconSolidSharpDuotone,
    "thin": ScannerTouchscreenIconThinSharpDuotone,
  },
};

export const ScannerTouchscreenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
