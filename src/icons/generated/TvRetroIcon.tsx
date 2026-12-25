import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TvRetroIconRegular as TvRetroIconRegularChisel } from "../static/chisel/t.js";
import { TvRetroIconLight as TvRetroIconLightClassic, TvRetroIconRegular as TvRetroIconRegularClassic, TvRetroIconSolid as TvRetroIconSolidClassic, TvRetroIconThin as TvRetroIconThinClassic } from "../static/classic/t.js";
import { TvRetroIconDefault as TvRetroIconDefaultDuotone, TvRetroIconLight as TvRetroIconLightDuotone, TvRetroIconRegular as TvRetroIconRegularDuotone, TvRetroIconThin as TvRetroIconThinDuotone } from "../static/duotone/t.js";
import { TvRetroIconSolid as TvRetroIconSolidEtch } from "../static/etch/t.js";
import { TvRetroIconThin as TvRetroIconThinGraphite } from "../static/graphite/t.js";
import { TvRetroIconDuoRegular as TvRetroIconDuoRegularJelly, TvRetroIconFillRegular as TvRetroIconFillRegularJelly, TvRetroIconRegular as TvRetroIconRegularJelly } from "../static/jelly/t.js";
import { TvRetroIconSolid as TvRetroIconSolidMosaic } from "../static/mosaic/t.js";
import { TvRetroIconRegular as TvRetroIconRegularPixel } from "../static/pixel/t.js";
import { TvRetroIconLight as TvRetroIconLightSharp, TvRetroIconRegular as TvRetroIconRegularSharp, TvRetroIconSolid as TvRetroIconSolidSharp, TvRetroIconThin as TvRetroIconThinSharp } from "../static/sharp/t.js";
import { TvRetroIconLight as TvRetroIconLightSharpDuotone, TvRetroIconRegular as TvRetroIconRegularSharpDuotone, TvRetroIconSolid as TvRetroIconSolidSharpDuotone, TvRetroIconThin as TvRetroIconThinSharpDuotone } from "../static/sharp-duotone/t.js";
import { TvRetroIconLight as TvRetroIconLightThumbprint } from "../static/thumbprint/t.js";
import { TvRetroIconDuoSemibold as TvRetroIconDuoSemiboldUtility, TvRetroIconFillSemibold as TvRetroIconFillSemiboldUtility, TvRetroIconSemibold as TvRetroIconSemiboldUtility } from "../static/utility/t.js";
import { TvRetroIconSolid as TvRetroIconSolidVellum } from "../static/vellum/t.js";
import { TvRetroIconSemibold as TvRetroIconSemiboldWhiteboard } from "../static/whiteboard/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": TvRetroIconRegularChisel,
  },
  "classic": {
    "light": TvRetroIconLightClassic,
    "regular": TvRetroIconRegularClassic,
    "solid": TvRetroIconSolidClassic,
    "thin": TvRetroIconThinClassic,
  },
  "duotone": {
    "default": TvRetroIconDefaultDuotone,
    "light": TvRetroIconLightDuotone,
    "regular": TvRetroIconRegularDuotone,
    "thin": TvRetroIconThinDuotone,
  },
  "etch": {
    "solid": TvRetroIconSolidEtch,
  },
  "graphite": {
    "thin": TvRetroIconThinGraphite,
  },
  "jelly": {
    "duo-regular": TvRetroIconDuoRegularJelly,
    "fill-regular": TvRetroIconFillRegularJelly,
    "regular": TvRetroIconRegularJelly,
  },
  "mosaic": {
    "solid": TvRetroIconSolidMosaic,
  },
  "pixel": {
    "regular": TvRetroIconRegularPixel,
  },
  "sharp": {
    "light": TvRetroIconLightSharp,
    "regular": TvRetroIconRegularSharp,
    "solid": TvRetroIconSolidSharp,
    "thin": TvRetroIconThinSharp,
  },
  "sharp-duotone": {
    "light": TvRetroIconLightSharpDuotone,
    "regular": TvRetroIconRegularSharpDuotone,
    "solid": TvRetroIconSolidSharpDuotone,
    "thin": TvRetroIconThinSharpDuotone,
  },
  "thumbprint": {
    "light": TvRetroIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": TvRetroIconDuoSemiboldUtility,
    "fill-semibold": TvRetroIconFillSemiboldUtility,
    "semibold": TvRetroIconSemiboldUtility,
  },
  "vellum": {
    "solid": TvRetroIconSolidVellum,
  },
  "whiteboard": {
    "semibold": TvRetroIconSemiboldWhiteboard,
  },
};

export const TvRetroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
