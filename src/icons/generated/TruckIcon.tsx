import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckIconRegular as TruckIconRegularChisel } from "../static/chisel/t.js";
import { TruckIconLight as TruckIconLightClassic, TruckIconRegular as TruckIconRegularClassic, TruckIconSolid as TruckIconSolidClassic, TruckIconThin as TruckIconThinClassic } from "../static/classic/t.js";
import { TruckIconDefault as TruckIconDefaultDuotone, TruckIconLight as TruckIconLightDuotone, TruckIconRegular as TruckIconRegularDuotone, TruckIconThin as TruckIconThinDuotone } from "../static/duotone/t.js";
import { TruckIconSolid as TruckIconSolidEtch } from "../static/etch/t.js";
import { TruckIconThin as TruckIconThinGraphite } from "../static/graphite/t.js";
import { TruckIconDuoRegular as TruckIconDuoRegularJelly, TruckIconFillRegular as TruckIconFillRegularJelly, TruckIconRegular as TruckIconRegularJelly } from "../static/jelly/t.js";
import { TruckIconSolid as TruckIconSolidMosaic } from "../static/mosaic/t.js";
import { TruckIconDuoSolid as TruckIconDuoSolidNotdog, TruckIconSolid as TruckIconSolidNotdog } from "../static/notdog/t.js";
import { TruckIconRegular as TruckIconRegularPixel } from "../static/pixel/t.js";
import { TruckIconLight as TruckIconLightSharp, TruckIconRegular as TruckIconRegularSharp, TruckIconSolid as TruckIconSolidSharp, TruckIconThin as TruckIconThinSharp } from "../static/sharp/t.js";
import { TruckIconLight as TruckIconLightSharpDuotone, TruckIconRegular as TruckIconRegularSharpDuotone, TruckIconSolid as TruckIconSolidSharpDuotone, TruckIconThin as TruckIconThinSharpDuotone } from "../static/sharp-duotone/t.js";
import { TruckIconDuoRegular as TruckIconDuoRegularSlab, TruckIconPressDuoRegular as TruckIconPressDuoRegularSlab, TruckIconPressRegular as TruckIconPressRegularSlab, TruckIconRegular as TruckIconRegularSlab } from "../static/slab/t.js";
import { TruckIconLight as TruckIconLightThumbprint } from "../static/thumbprint/t.js";
import { TruckIconDuoSemibold as TruckIconDuoSemiboldUtility, TruckIconFillSemibold as TruckIconFillSemiboldUtility, TruckIconSemibold as TruckIconSemiboldUtility } from "../static/utility/t.js";
import { TruckIconSolid as TruckIconSolidVellum } from "../static/vellum/t.js";
import { TruckIconSemibold as TruckIconSemiboldWhiteboard } from "../static/whiteboard/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": TruckIconRegularChisel,
  },
  "classic": {
    "light": TruckIconLightClassic,
    "regular": TruckIconRegularClassic,
    "solid": TruckIconSolidClassic,
    "thin": TruckIconThinClassic,
  },
  "duotone": {
    "default": TruckIconDefaultDuotone,
    "light": TruckIconLightDuotone,
    "regular": TruckIconRegularDuotone,
    "thin": TruckIconThinDuotone,
  },
  "etch": {
    "solid": TruckIconSolidEtch,
  },
  "graphite": {
    "thin": TruckIconThinGraphite,
  },
  "jelly": {
    "duo-regular": TruckIconDuoRegularJelly,
    "fill-regular": TruckIconFillRegularJelly,
    "regular": TruckIconRegularJelly,
  },
  "mosaic": {
    "solid": TruckIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": TruckIconDuoSolidNotdog,
    "solid": TruckIconSolidNotdog,
  },
  "pixel": {
    "regular": TruckIconRegularPixel,
  },
  "sharp": {
    "light": TruckIconLightSharp,
    "regular": TruckIconRegularSharp,
    "solid": TruckIconSolidSharp,
    "thin": TruckIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckIconLightSharpDuotone,
    "regular": TruckIconRegularSharpDuotone,
    "solid": TruckIconSolidSharpDuotone,
    "thin": TruckIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": TruckIconDuoRegularSlab,
    "press-duo-regular": TruckIconPressDuoRegularSlab,
    "press-regular": TruckIconPressRegularSlab,
    "regular": TruckIconRegularSlab,
  },
  "thumbprint": {
    "light": TruckIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": TruckIconDuoSemiboldUtility,
    "fill-semibold": TruckIconFillSemiboldUtility,
    "semibold": TruckIconSemiboldUtility,
  },
  "vellum": {
    "solid": TruckIconSolidVellum,
  },
  "whiteboard": {
    "semibold": TruckIconSemiboldWhiteboard,
  },
};

export const TruckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
