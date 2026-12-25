import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleIconRegular as CircleIconRegularChisel } from "../static/chisel/c.js";
import { CircleIconLight as CircleIconLightClassic, CircleIconRegular as CircleIconRegularClassic, CircleIconSolid as CircleIconSolidClassic, CircleIconThin as CircleIconThinClassic } from "../static/classic/c.js";
import { CircleIconLight as CircleIconLightDuotone, CircleIconRegular as CircleIconRegularDuotone, CircleIconThin as CircleIconThinDuotone } from "../static/duotone/c.js";
import { CircleIconSolid as CircleIconSolidEtch } from "../static/etch/c.js";
import { CircleIconThin as CircleIconThinGraphite } from "../static/graphite/c.js";
import { CircleIconDuoRegular as CircleIconDuoRegularJelly, CircleIconFillRegular as CircleIconFillRegularJelly, CircleIconRegular as CircleIconRegularJelly } from "../static/jelly/c.js";
import { CircleIconSolid as CircleIconSolidMosaic } from "../static/mosaic/c.js";
import { CircleIconDuoSolid as CircleIconDuoSolidNotdog, CircleIconSolid as CircleIconSolidNotdog } from "../static/notdog/c.js";
import { CircleIconRegular as CircleIconRegularPixel } from "../static/pixel/c.js";
import { CircleIconLight as CircleIconLightSharp, CircleIconRegular as CircleIconRegularSharp, CircleIconSolid as CircleIconSolidSharp, CircleIconThin as CircleIconThinSharp } from "../static/sharp/c.js";
import { CircleIconLight as CircleIconLightSharpDuotone, CircleIconRegular as CircleIconRegularSharpDuotone, CircleIconThin as CircleIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CircleIconDuoRegular as CircleIconDuoRegularSlab, CircleIconPressDuoRegular as CircleIconPressDuoRegularSlab, CircleIconPressRegular as CircleIconPressRegularSlab, CircleIconRegular as CircleIconRegularSlab } from "../static/slab/c.js";
import { CircleIconLight as CircleIconLightThumbprint } from "../static/thumbprint/c.js";
import { CircleIconDuoSemibold as CircleIconDuoSemiboldUtility, CircleIconFillSemibold as CircleIconFillSemiboldUtility, CircleIconSemibold as CircleIconSemiboldUtility } from "../static/utility/c.js";
import { CircleIconSolid as CircleIconSolidVellum } from "../static/vellum/c.js";
import { CircleIconSemibold as CircleIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CircleIconRegularChisel,
  },
  "classic": {
    "light": CircleIconLightClassic,
    "regular": CircleIconRegularClassic,
    "solid": CircleIconSolidClassic,
    "thin": CircleIconThinClassic,
  },
  "duotone": {
    "light": CircleIconLightDuotone,
    "regular": CircleIconRegularDuotone,
    "thin": CircleIconThinDuotone,
  },
  "etch": {
    "solid": CircleIconSolidEtch,
  },
  "graphite": {
    "thin": CircleIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CircleIconDuoRegularJelly,
    "fill-regular": CircleIconFillRegularJelly,
    "regular": CircleIconRegularJelly,
  },
  "mosaic": {
    "solid": CircleIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CircleIconDuoSolidNotdog,
    "solid": CircleIconSolidNotdog,
  },
  "pixel": {
    "regular": CircleIconRegularPixel,
  },
  "sharp": {
    "light": CircleIconLightSharp,
    "regular": CircleIconRegularSharp,
    "solid": CircleIconSolidSharp,
    "thin": CircleIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleIconLightSharpDuotone,
    "regular": CircleIconRegularSharpDuotone,
    "thin": CircleIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CircleIconDuoRegularSlab,
    "press-duo-regular": CircleIconPressDuoRegularSlab,
    "press-regular": CircleIconPressRegularSlab,
    "regular": CircleIconRegularSlab,
  },
  "thumbprint": {
    "light": CircleIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CircleIconDuoSemiboldUtility,
    "fill-semibold": CircleIconFillSemiboldUtility,
    "semibold": CircleIconSemiboldUtility,
  },
  "vellum": {
    "solid": CircleIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CircleIconSemiboldWhiteboard,
  },
};

export const CircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
