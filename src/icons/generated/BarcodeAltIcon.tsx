import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarcodeAltIconLight as BarcodeAltIconLightClassic, BarcodeAltIconRegular as BarcodeAltIconRegularClassic, BarcodeAltIconSolid as BarcodeAltIconSolidClassic, BarcodeAltIconThin as BarcodeAltIconThinClassic } from "../static/classic/b.js";
import { BarcodeAltIconDefault as BarcodeAltIconDefaultDuotone, BarcodeAltIconLight as BarcodeAltIconLightDuotone, BarcodeAltIconRegular as BarcodeAltIconRegularDuotone, BarcodeAltIconThin as BarcodeAltIconThinDuotone } from "../static/duotone/b.js";
import { BarcodeAltIconLight as BarcodeAltIconLightSharp, BarcodeAltIconRegular as BarcodeAltIconRegularSharp, BarcodeAltIconSolid as BarcodeAltIconSolidSharp, BarcodeAltIconThin as BarcodeAltIconThinSharp } from "../static/sharp/b.js";
import { BarcodeAltIconLight as BarcodeAltIconLightSharpDuotone, BarcodeAltIconRegular as BarcodeAltIconRegularSharpDuotone, BarcodeAltIconSolid as BarcodeAltIconSolidSharpDuotone, BarcodeAltIconThin as BarcodeAltIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarcodeAltIconLightClassic,
    "regular": BarcodeAltIconRegularClassic,
    "solid": BarcodeAltIconSolidClassic,
    "thin": BarcodeAltIconThinClassic,
  },
  "duotone": {
    "default": BarcodeAltIconDefaultDuotone,
    "light": BarcodeAltIconLightDuotone,
    "regular": BarcodeAltIconRegularDuotone,
    "thin": BarcodeAltIconThinDuotone,
  },
  "sharp": {
    "light": BarcodeAltIconLightSharp,
    "regular": BarcodeAltIconRegularSharp,
    "solid": BarcodeAltIconSolidSharp,
    "thin": BarcodeAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarcodeAltIconLightSharpDuotone,
    "regular": BarcodeAltIconRegularSharpDuotone,
    "solid": BarcodeAltIconSolidSharpDuotone,
    "thin": BarcodeAltIconThinSharpDuotone,
  },
};

export const BarcodeAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
