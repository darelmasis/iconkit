import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyBillWaveIconRegular as MoneyBillWaveIconRegularChisel } from "../static/chisel/m.js";
import { MoneyBillWaveIconLight as MoneyBillWaveIconLightClassic, MoneyBillWaveIconRegular as MoneyBillWaveIconRegularClassic, MoneyBillWaveIconSolid as MoneyBillWaveIconSolidClassic, MoneyBillWaveIconThin as MoneyBillWaveIconThinClassic } from "../static/classic/m.js";
import { MoneyBillWaveIconDefault as MoneyBillWaveIconDefaultDuotone, MoneyBillWaveIconLight as MoneyBillWaveIconLightDuotone, MoneyBillWaveIconRegular as MoneyBillWaveIconRegularDuotone, MoneyBillWaveIconThin as MoneyBillWaveIconThinDuotone } from "../static/duotone/m.js";
import { MoneyBillWaveIconSolid as MoneyBillWaveIconSolidEtch } from "../static/etch/m.js";
import { MoneyBillWaveIconSolid as MoneyBillWaveIconSolidMosaic } from "../static/mosaic/m.js";
import { MoneyBillWaveIconDuoSolid as MoneyBillWaveIconDuoSolidNotdog, MoneyBillWaveIconSolid as MoneyBillWaveIconSolidNotdog } from "../static/notdog/m.js";
import { MoneyBillWaveIconRegular as MoneyBillWaveIconRegularPixel } from "../static/pixel/m.js";
import { MoneyBillWaveIconLight as MoneyBillWaveIconLightSharp, MoneyBillWaveIconRegular as MoneyBillWaveIconRegularSharp, MoneyBillWaveIconSolid as MoneyBillWaveIconSolidSharp, MoneyBillWaveIconThin as MoneyBillWaveIconThinSharp } from "../static/sharp/m.js";
import { MoneyBillWaveIconLight as MoneyBillWaveIconLightSharpDuotone, MoneyBillWaveIconRegular as MoneyBillWaveIconRegularSharpDuotone, MoneyBillWaveIconSolid as MoneyBillWaveIconSolidSharpDuotone, MoneyBillWaveIconThin as MoneyBillWaveIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MoneyBillWaveIconDuoRegular as MoneyBillWaveIconDuoRegularSlab, MoneyBillWaveIconPressDuoRegular as MoneyBillWaveIconPressDuoRegularSlab, MoneyBillWaveIconPressRegular as MoneyBillWaveIconPressRegularSlab, MoneyBillWaveIconRegular as MoneyBillWaveIconRegularSlab } from "../static/slab/m.js";
import { MoneyBillWaveIconLight as MoneyBillWaveIconLightThumbprint } from "../static/thumbprint/m.js";
import { MoneyBillWaveIconDuoSemibold as MoneyBillWaveIconDuoSemiboldUtility, MoneyBillWaveIconFillSemibold as MoneyBillWaveIconFillSemiboldUtility, MoneyBillWaveIconSemibold as MoneyBillWaveIconSemiboldUtility } from "../static/utility/m.js";
import { MoneyBillWaveIconSolid as MoneyBillWaveIconSolidVellum } from "../static/vellum/m.js";
import { MoneyBillWaveIconSemibold as MoneyBillWaveIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": MoneyBillWaveIconRegularChisel,
  },
  "classic": {
    "light": MoneyBillWaveIconLightClassic,
    "regular": MoneyBillWaveIconRegularClassic,
    "solid": MoneyBillWaveIconSolidClassic,
    "thin": MoneyBillWaveIconThinClassic,
  },
  "duotone": {
    "default": MoneyBillWaveIconDefaultDuotone,
    "light": MoneyBillWaveIconLightDuotone,
    "regular": MoneyBillWaveIconRegularDuotone,
    "thin": MoneyBillWaveIconThinDuotone,
  },
  "etch": {
    "solid": MoneyBillWaveIconSolidEtch,
  },
  "mosaic": {
    "solid": MoneyBillWaveIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": MoneyBillWaveIconDuoSolidNotdog,
    "solid": MoneyBillWaveIconSolidNotdog,
  },
  "pixel": {
    "regular": MoneyBillWaveIconRegularPixel,
  },
  "sharp": {
    "light": MoneyBillWaveIconLightSharp,
    "regular": MoneyBillWaveIconRegularSharp,
    "solid": MoneyBillWaveIconSolidSharp,
    "thin": MoneyBillWaveIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyBillWaveIconLightSharpDuotone,
    "regular": MoneyBillWaveIconRegularSharpDuotone,
    "solid": MoneyBillWaveIconSolidSharpDuotone,
    "thin": MoneyBillWaveIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": MoneyBillWaveIconDuoRegularSlab,
    "press-duo-regular": MoneyBillWaveIconPressDuoRegularSlab,
    "press-regular": MoneyBillWaveIconPressRegularSlab,
    "regular": MoneyBillWaveIconRegularSlab,
  },
  "thumbprint": {
    "light": MoneyBillWaveIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": MoneyBillWaveIconDuoSemiboldUtility,
    "fill-semibold": MoneyBillWaveIconFillSemiboldUtility,
    "semibold": MoneyBillWaveIconSemiboldUtility,
  },
  "vellum": {
    "solid": MoneyBillWaveIconSolidVellum,
  },
  "whiteboard": {
    "semibold": MoneyBillWaveIconSemiboldWhiteboard,
  },
};

export const MoneyBillWaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
