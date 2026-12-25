import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EyeIconRegular as EyeIconRegularChisel } from "../static/chisel/e.js";
import { EyeIconLight as EyeIconLightClassic, EyeIconRegular as EyeIconRegularClassic, EyeIconSolid as EyeIconSolidClassic, EyeIconThin as EyeIconThinClassic } from "../static/classic/e.js";
import { EyeIconDefault as EyeIconDefaultDuotone, EyeIconLight as EyeIconLightDuotone, EyeIconRegular as EyeIconRegularDuotone, EyeIconThin as EyeIconThinDuotone } from "../static/duotone/e.js";
import { EyeIconSolid as EyeIconSolidEtch } from "../static/etch/e.js";
import { EyeIconThin as EyeIconThinGraphite } from "../static/graphite/e.js";
import { EyeIconDuoRegular as EyeIconDuoRegularJelly, EyeIconFillRegular as EyeIconFillRegularJelly, EyeIconRegular as EyeIconRegularJelly } from "../static/jelly/e.js";
import { EyeIconSolid as EyeIconSolidMosaic } from "../static/mosaic/e.js";
import { EyeIconDuoSolid as EyeIconDuoSolidNotdog, EyeIconSolid as EyeIconSolidNotdog } from "../static/notdog/e.js";
import { EyeIconRegular as EyeIconRegularPixel } from "../static/pixel/e.js";
import { EyeIconLight as EyeIconLightSharp, EyeIconRegular as EyeIconRegularSharp, EyeIconSolid as EyeIconSolidSharp, EyeIconThin as EyeIconThinSharp } from "../static/sharp/e.js";
import { EyeIconLight as EyeIconLightSharpDuotone, EyeIconRegular as EyeIconRegularSharpDuotone, EyeIconSolid as EyeIconSolidSharpDuotone, EyeIconThin as EyeIconThinSharpDuotone } from "../static/sharp-duotone/e.js";
import { EyeIconDuoRegular as EyeIconDuoRegularSlab, EyeIconPressDuoRegular as EyeIconPressDuoRegularSlab, EyeIconPressRegular as EyeIconPressRegularSlab, EyeIconRegular as EyeIconRegularSlab } from "../static/slab/e.js";
import { EyeIconLight as EyeIconLightThumbprint } from "../static/thumbprint/e.js";
import { EyeIconDuoSemibold as EyeIconDuoSemiboldUtility, EyeIconFillSemibold as EyeIconFillSemiboldUtility, EyeIconSemibold as EyeIconSemiboldUtility } from "../static/utility/e.js";
import { EyeIconSolid as EyeIconSolidVellum } from "../static/vellum/e.js";
import { EyeIconSemibold as EyeIconSemiboldWhiteboard } from "../static/whiteboard/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": EyeIconRegularChisel,
  },
  "classic": {
    "light": EyeIconLightClassic,
    "regular": EyeIconRegularClassic,
    "solid": EyeIconSolidClassic,
    "thin": EyeIconThinClassic,
  },
  "duotone": {
    "default": EyeIconDefaultDuotone,
    "light": EyeIconLightDuotone,
    "regular": EyeIconRegularDuotone,
    "thin": EyeIconThinDuotone,
  },
  "etch": {
    "solid": EyeIconSolidEtch,
  },
  "graphite": {
    "thin": EyeIconThinGraphite,
  },
  "jelly": {
    "duo-regular": EyeIconDuoRegularJelly,
    "fill-regular": EyeIconFillRegularJelly,
    "regular": EyeIconRegularJelly,
  },
  "mosaic": {
    "solid": EyeIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": EyeIconDuoSolidNotdog,
    "solid": EyeIconSolidNotdog,
  },
  "pixel": {
    "regular": EyeIconRegularPixel,
  },
  "sharp": {
    "light": EyeIconLightSharp,
    "regular": EyeIconRegularSharp,
    "solid": EyeIconSolidSharp,
    "thin": EyeIconThinSharp,
  },
  "sharp-duotone": {
    "light": EyeIconLightSharpDuotone,
    "regular": EyeIconRegularSharpDuotone,
    "solid": EyeIconSolidSharpDuotone,
    "thin": EyeIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": EyeIconDuoRegularSlab,
    "press-duo-regular": EyeIconPressDuoRegularSlab,
    "press-regular": EyeIconPressRegularSlab,
    "regular": EyeIconRegularSlab,
  },
  "thumbprint": {
    "light": EyeIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": EyeIconDuoSemiboldUtility,
    "fill-semibold": EyeIconFillSemiboldUtility,
    "semibold": EyeIconSemiboldUtility,
  },
  "vellum": {
    "solid": EyeIconSolidVellum,
  },
  "whiteboard": {
    "semibold": EyeIconSemiboldWhiteboard,
  },
};

export const EyeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
