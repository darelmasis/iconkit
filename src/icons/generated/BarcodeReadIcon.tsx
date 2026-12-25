import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarcodeReadIconLight as BarcodeReadIconLightClassic, BarcodeReadIconRegular as BarcodeReadIconRegularClassic, BarcodeReadIconSolid as BarcodeReadIconSolidClassic, BarcodeReadIconThin as BarcodeReadIconThinClassic } from "../static/classic/b.js";
import { BarcodeReadIconDefault as BarcodeReadIconDefaultDuotone, BarcodeReadIconLight as BarcodeReadIconLightDuotone, BarcodeReadIconRegular as BarcodeReadIconRegularDuotone, BarcodeReadIconThin as BarcodeReadIconThinDuotone } from "../static/duotone/b.js";
import { BarcodeReadIconLight as BarcodeReadIconLightSharp, BarcodeReadIconRegular as BarcodeReadIconRegularSharp, BarcodeReadIconSolid as BarcodeReadIconSolidSharp, BarcodeReadIconThin as BarcodeReadIconThinSharp } from "../static/sharp/b.js";
import { BarcodeReadIconLight as BarcodeReadIconLightSharpDuotone, BarcodeReadIconRegular as BarcodeReadIconRegularSharpDuotone, BarcodeReadIconSolid as BarcodeReadIconSolidSharpDuotone, BarcodeReadIconThin as BarcodeReadIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarcodeReadIconLightClassic,
    "regular": BarcodeReadIconRegularClassic,
    "solid": BarcodeReadIconSolidClassic,
    "thin": BarcodeReadIconThinClassic,
  },
  "duotone": {
    "default": BarcodeReadIconDefaultDuotone,
    "light": BarcodeReadIconLightDuotone,
    "regular": BarcodeReadIconRegularDuotone,
    "thin": BarcodeReadIconThinDuotone,
  },
  "sharp": {
    "light": BarcodeReadIconLightSharp,
    "regular": BarcodeReadIconRegularSharp,
    "solid": BarcodeReadIconSolidSharp,
    "thin": BarcodeReadIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarcodeReadIconLightSharpDuotone,
    "regular": BarcodeReadIconRegularSharpDuotone,
    "solid": BarcodeReadIconSolidSharpDuotone,
    "thin": BarcodeReadIconThinSharpDuotone,
  },
};

export const BarcodeReadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
