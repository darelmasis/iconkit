import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceMehIconRegular as FaceMehIconRegularChisel } from "../static/chisel/f.js";
import { FaceMehIconLight as FaceMehIconLightClassic, FaceMehIconRegular as FaceMehIconRegularClassic, FaceMehIconSolid as FaceMehIconSolidClassic, FaceMehIconThin as FaceMehIconThinClassic } from "../static/classic/f.js";
import { FaceMehIconDefault as FaceMehIconDefaultDuotone, FaceMehIconLight as FaceMehIconLightDuotone, FaceMehIconRegular as FaceMehIconRegularDuotone, FaceMehIconThin as FaceMehIconThinDuotone } from "../static/duotone/f.js";
import { FaceMehIconSolid as FaceMehIconSolidEtch } from "../static/etch/f.js";
import { FaceMehIconThin as FaceMehIconThinGraphite } from "../static/graphite/f.js";
import { FaceMehIconDuoRegular as FaceMehIconDuoRegularJelly, FaceMehIconFillRegular as FaceMehIconFillRegularJelly, FaceMehIconRegular as FaceMehIconRegularJelly } from "../static/jelly/f.js";
import { FaceMehIconSolid as FaceMehIconSolidMosaic } from "../static/mosaic/f.js";
import { FaceMehIconDuoSolid as FaceMehIconDuoSolidNotdog, FaceMehIconSolid as FaceMehIconSolidNotdog } from "../static/notdog/f.js";
import { FaceMehIconRegular as FaceMehIconRegularPixel } from "../static/pixel/f.js";
import { FaceMehIconLight as FaceMehIconLightSharp, FaceMehIconRegular as FaceMehIconRegularSharp, FaceMehIconSolid as FaceMehIconSolidSharp, FaceMehIconThin as FaceMehIconThinSharp } from "../static/sharp/f.js";
import { FaceMehIconLight as FaceMehIconLightSharpDuotone, FaceMehIconRegular as FaceMehIconRegularSharpDuotone, FaceMehIconSolid as FaceMehIconSolidSharpDuotone, FaceMehIconThin as FaceMehIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FaceMehIconDuoRegular as FaceMehIconDuoRegularSlab, FaceMehIconPressDuoRegular as FaceMehIconPressDuoRegularSlab, FaceMehIconPressRegular as FaceMehIconPressRegularSlab, FaceMehIconRegular as FaceMehIconRegularSlab } from "../static/slab/f.js";
import { FaceMehIconLight as FaceMehIconLightThumbprint } from "../static/thumbprint/f.js";
import { FaceMehIconDuoSemibold as FaceMehIconDuoSemiboldUtility, FaceMehIconFillSemibold as FaceMehIconFillSemiboldUtility, FaceMehIconSemibold as FaceMehIconSemiboldUtility } from "../static/utility/f.js";
import { FaceMehIconSolid as FaceMehIconSolidVellum } from "../static/vellum/f.js";
import { FaceMehIconSemibold as FaceMehIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": FaceMehIconRegularChisel,
  },
  "classic": {
    "light": FaceMehIconLightClassic,
    "regular": FaceMehIconRegularClassic,
    "solid": FaceMehIconSolidClassic,
    "thin": FaceMehIconThinClassic,
  },
  "duotone": {
    "default": FaceMehIconDefaultDuotone,
    "light": FaceMehIconLightDuotone,
    "regular": FaceMehIconRegularDuotone,
    "thin": FaceMehIconThinDuotone,
  },
  "etch": {
    "solid": FaceMehIconSolidEtch,
  },
  "graphite": {
    "thin": FaceMehIconThinGraphite,
  },
  "jelly": {
    "duo-regular": FaceMehIconDuoRegularJelly,
    "fill-regular": FaceMehIconFillRegularJelly,
    "regular": FaceMehIconRegularJelly,
  },
  "mosaic": {
    "solid": FaceMehIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": FaceMehIconDuoSolidNotdog,
    "solid": FaceMehIconSolidNotdog,
  },
  "pixel": {
    "regular": FaceMehIconRegularPixel,
  },
  "sharp": {
    "light": FaceMehIconLightSharp,
    "regular": FaceMehIconRegularSharp,
    "solid": FaceMehIconSolidSharp,
    "thin": FaceMehIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceMehIconLightSharpDuotone,
    "regular": FaceMehIconRegularSharpDuotone,
    "solid": FaceMehIconSolidSharpDuotone,
    "thin": FaceMehIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": FaceMehIconDuoRegularSlab,
    "press-duo-regular": FaceMehIconPressDuoRegularSlab,
    "press-regular": FaceMehIconPressRegularSlab,
    "regular": FaceMehIconRegularSlab,
  },
  "thumbprint": {
    "light": FaceMehIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": FaceMehIconDuoSemiboldUtility,
    "fill-semibold": FaceMehIconFillSemiboldUtility,
    "semibold": FaceMehIconSemiboldUtility,
  },
  "vellum": {
    "solid": FaceMehIconSolidVellum,
  },
  "whiteboard": {
    "semibold": FaceMehIconSemiboldWhiteboard,
  },
};

export const FaceMehIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
