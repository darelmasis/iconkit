import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrophyIconRegular as TrophyIconRegularChisel } from "../static/chisel/t.js";
import { TrophyIconLight as TrophyIconLightClassic, TrophyIconRegular as TrophyIconRegularClassic, TrophyIconSolid as TrophyIconSolidClassic, TrophyIconThin as TrophyIconThinClassic } from "../static/classic/t.js";
import { TrophyIconDefault as TrophyIconDefaultDuotone, TrophyIconLight as TrophyIconLightDuotone, TrophyIconRegular as TrophyIconRegularDuotone, TrophyIconThin as TrophyIconThinDuotone } from "../static/duotone/t.js";
import { TrophyIconSolid as TrophyIconSolidEtch } from "../static/etch/t.js";
import { TrophyIconThin as TrophyIconThinGraphite } from "../static/graphite/t.js";
import { TrophyIconDuoRegular as TrophyIconDuoRegularJelly, TrophyIconFillRegular as TrophyIconFillRegularJelly, TrophyIconRegular as TrophyIconRegularJelly } from "../static/jelly/t.js";
import { TrophyIconSolid as TrophyIconSolidMosaic } from "../static/mosaic/t.js";
import { TrophyIconDuoSolid as TrophyIconDuoSolidNotdog, TrophyIconSolid as TrophyIconSolidNotdog } from "../static/notdog/t.js";
import { TrophyIconRegular as TrophyIconRegularPixel } from "../static/pixel/t.js";
import { TrophyIconLight as TrophyIconLightSharp, TrophyIconRegular as TrophyIconRegularSharp, TrophyIconSolid as TrophyIconSolidSharp, TrophyIconThin as TrophyIconThinSharp } from "../static/sharp/t.js";
import { TrophyIconLight as TrophyIconLightSharpDuotone, TrophyIconRegular as TrophyIconRegularSharpDuotone, TrophyIconSolid as TrophyIconSolidSharpDuotone, TrophyIconThin as TrophyIconThinSharpDuotone } from "../static/sharp-duotone/t.js";
import { TrophyIconDuoRegular as TrophyIconDuoRegularSlab, TrophyIconPressDuoRegular as TrophyIconPressDuoRegularSlab, TrophyIconPressRegular as TrophyIconPressRegularSlab, TrophyIconRegular as TrophyIconRegularSlab } from "../static/slab/t.js";
import { TrophyIconLight as TrophyIconLightThumbprint } from "../static/thumbprint/t.js";
import { TrophyIconDuoSemibold as TrophyIconDuoSemiboldUtility, TrophyIconFillSemibold as TrophyIconFillSemiboldUtility, TrophyIconSemibold as TrophyIconSemiboldUtility } from "../static/utility/t.js";
import { TrophyIconSolid as TrophyIconSolidVellum } from "../static/vellum/t.js";
import { TrophyIconSemibold as TrophyIconSemiboldWhiteboard } from "../static/whiteboard/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": TrophyIconRegularChisel,
  },
  "classic": {
    "light": TrophyIconLightClassic,
    "regular": TrophyIconRegularClassic,
    "solid": TrophyIconSolidClassic,
    "thin": TrophyIconThinClassic,
  },
  "duotone": {
    "default": TrophyIconDefaultDuotone,
    "light": TrophyIconLightDuotone,
    "regular": TrophyIconRegularDuotone,
    "thin": TrophyIconThinDuotone,
  },
  "etch": {
    "solid": TrophyIconSolidEtch,
  },
  "graphite": {
    "thin": TrophyIconThinGraphite,
  },
  "jelly": {
    "duo-regular": TrophyIconDuoRegularJelly,
    "fill-regular": TrophyIconFillRegularJelly,
    "regular": TrophyIconRegularJelly,
  },
  "mosaic": {
    "solid": TrophyIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": TrophyIconDuoSolidNotdog,
    "solid": TrophyIconSolidNotdog,
  },
  "pixel": {
    "regular": TrophyIconRegularPixel,
  },
  "sharp": {
    "light": TrophyIconLightSharp,
    "regular": TrophyIconRegularSharp,
    "solid": TrophyIconSolidSharp,
    "thin": TrophyIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrophyIconLightSharpDuotone,
    "regular": TrophyIconRegularSharpDuotone,
    "solid": TrophyIconSolidSharpDuotone,
    "thin": TrophyIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": TrophyIconDuoRegularSlab,
    "press-duo-regular": TrophyIconPressDuoRegularSlab,
    "press-regular": TrophyIconPressRegularSlab,
    "regular": TrophyIconRegularSlab,
  },
  "thumbprint": {
    "light": TrophyIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": TrophyIconDuoSemiboldUtility,
    "fill-semibold": TrophyIconFillSemiboldUtility,
    "semibold": TrophyIconSemiboldUtility,
  },
  "vellum": {
    "solid": TrophyIconSolidVellum,
  },
  "whiteboard": {
    "semibold": TrophyIconSemiboldWhiteboard,
  },
};

export const TrophyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
