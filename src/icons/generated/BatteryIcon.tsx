import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BatteryIconRegular as BatteryIconRegularChisel } from "../static/chisel/b.js";
import { BatteryIconLight as BatteryIconLightClassic, BatteryIconRegular as BatteryIconRegularClassic, BatteryIconSolid as BatteryIconSolidClassic, BatteryIconThin as BatteryIconThinClassic } from "../static/classic/b.js";
import { BatteryIconDefault as BatteryIconDefaultDuotone, BatteryIconLight as BatteryIconLightDuotone, BatteryIconRegular as BatteryIconRegularDuotone, BatteryIconThin as BatteryIconThinDuotone } from "../static/duotone/b.js";
import { BatteryIconThin as BatteryIconThinGraphite } from "../static/graphite/b.js";
import { BatteryIconSolid as BatteryIconSolidMosaic } from "../static/mosaic/b.js";
import { BatteryIconRegular as BatteryIconRegularPixel } from "../static/pixel/b.js";
import { BatteryIconLight as BatteryIconLightSharp, BatteryIconRegular as BatteryIconRegularSharp, BatteryIconSolid as BatteryIconSolidSharp, BatteryIconThin as BatteryIconThinSharp } from "../static/sharp/b.js";
import { BatteryIconLight as BatteryIconLightSharpDuotone, BatteryIconRegular as BatteryIconRegularSharpDuotone, BatteryIconSolid as BatteryIconSolidSharpDuotone, BatteryIconThin as BatteryIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BatteryIconLight as BatteryIconLightThumbprint } from "../static/thumbprint/b.js";
import { BatteryIconDuoSemibold as BatteryIconDuoSemiboldUtility, BatteryIconFillSemibold as BatteryIconFillSemiboldUtility, BatteryIconSemibold as BatteryIconSemiboldUtility } from "../static/utility/b.js";
import { BatteryIconSolid as BatteryIconSolidVellum } from "../static/vellum/b.js";
import { BatteryIconSemibold as BatteryIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BatteryIconRegularChisel,
  },
  "classic": {
    "light": BatteryIconLightClassic,
    "regular": BatteryIconRegularClassic,
    "solid": BatteryIconSolidClassic,
    "thin": BatteryIconThinClassic,
  },
  "duotone": {
    "default": BatteryIconDefaultDuotone,
    "light": BatteryIconLightDuotone,
    "regular": BatteryIconRegularDuotone,
    "thin": BatteryIconThinDuotone,
  },
  "graphite": {
    "thin": BatteryIconThinGraphite,
  },
  "mosaic": {
    "solid": BatteryIconSolidMosaic,
  },
  "pixel": {
    "regular": BatteryIconRegularPixel,
  },
  "sharp": {
    "light": BatteryIconLightSharp,
    "regular": BatteryIconRegularSharp,
    "solid": BatteryIconSolidSharp,
    "thin": BatteryIconThinSharp,
  },
  "sharp-duotone": {
    "light": BatteryIconLightSharpDuotone,
    "regular": BatteryIconRegularSharpDuotone,
    "solid": BatteryIconSolidSharpDuotone,
    "thin": BatteryIconThinSharpDuotone,
  },
  "thumbprint": {
    "light": BatteryIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BatteryIconDuoSemiboldUtility,
    "fill-semibold": BatteryIconFillSemiboldUtility,
    "semibold": BatteryIconSemiboldUtility,
  },
  "vellum": {
    "solid": BatteryIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BatteryIconSemiboldWhiteboard,
  },
};

export const BatteryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
