import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceFrownIconRegular as FaceFrownIconRegularChisel } from "../static/chisel/f.js";
import { FaceFrownIconLight as FaceFrownIconLightClassic, FaceFrownIconRegular as FaceFrownIconRegularClassic, FaceFrownIconSolid as FaceFrownIconSolidClassic, FaceFrownIconThin as FaceFrownIconThinClassic } from "../static/classic/f.js";
import { FaceFrownIconDefault as FaceFrownIconDefaultDuotone, FaceFrownIconLight as FaceFrownIconLightDuotone, FaceFrownIconRegular as FaceFrownIconRegularDuotone, FaceFrownIconThin as FaceFrownIconThinDuotone } from "../static/duotone/f.js";
import { FaceFrownIconSolid as FaceFrownIconSolidEtch } from "../static/etch/f.js";
import { FaceFrownIconThin as FaceFrownIconThinGraphite } from "../static/graphite/f.js";
import { FaceFrownIconDuoRegular as FaceFrownIconDuoRegularJelly, FaceFrownIconFillRegular as FaceFrownIconFillRegularJelly, FaceFrownIconRegular as FaceFrownIconRegularJelly } from "../static/jelly/f.js";
import { FaceFrownIconSolid as FaceFrownIconSolidMosaic } from "../static/mosaic/f.js";
import { FaceFrownIconDuoSolid as FaceFrownIconDuoSolidNotdog, FaceFrownIconSolid as FaceFrownIconSolidNotdog } from "../static/notdog/f.js";
import { FaceFrownIconRegular as FaceFrownIconRegularPixel } from "../static/pixel/f.js";
import { FaceFrownIconLight as FaceFrownIconLightSharp, FaceFrownIconRegular as FaceFrownIconRegularSharp, FaceFrownIconSolid as FaceFrownIconSolidSharp, FaceFrownIconThin as FaceFrownIconThinSharp } from "../static/sharp/f.js";
import { FaceFrownIconLight as FaceFrownIconLightSharpDuotone, FaceFrownIconRegular as FaceFrownIconRegularSharpDuotone, FaceFrownIconSolid as FaceFrownIconSolidSharpDuotone, FaceFrownIconThin as FaceFrownIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FaceFrownIconDuoRegular as FaceFrownIconDuoRegularSlab, FaceFrownIconPressDuoRegular as FaceFrownIconPressDuoRegularSlab, FaceFrownIconPressRegular as FaceFrownIconPressRegularSlab, FaceFrownIconRegular as FaceFrownIconRegularSlab } from "../static/slab/f.js";
import { FaceFrownIconLight as FaceFrownIconLightThumbprint } from "../static/thumbprint/f.js";
import { FaceFrownIconDuoSemibold as FaceFrownIconDuoSemiboldUtility, FaceFrownIconFillSemibold as FaceFrownIconFillSemiboldUtility, FaceFrownIconSemibold as FaceFrownIconSemiboldUtility } from "../static/utility/f.js";
import { FaceFrownIconSolid as FaceFrownIconSolidVellum } from "../static/vellum/f.js";
import { FaceFrownIconSemibold as FaceFrownIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": FaceFrownIconRegularChisel,
  },
  "classic": {
    "light": FaceFrownIconLightClassic,
    "regular": FaceFrownIconRegularClassic,
    "solid": FaceFrownIconSolidClassic,
    "thin": FaceFrownIconThinClassic,
  },
  "duotone": {
    "default": FaceFrownIconDefaultDuotone,
    "light": FaceFrownIconLightDuotone,
    "regular": FaceFrownIconRegularDuotone,
    "thin": FaceFrownIconThinDuotone,
  },
  "etch": {
    "solid": FaceFrownIconSolidEtch,
  },
  "graphite": {
    "thin": FaceFrownIconThinGraphite,
  },
  "jelly": {
    "duo-regular": FaceFrownIconDuoRegularJelly,
    "fill-regular": FaceFrownIconFillRegularJelly,
    "regular": FaceFrownIconRegularJelly,
  },
  "mosaic": {
    "solid": FaceFrownIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": FaceFrownIconDuoSolidNotdog,
    "solid": FaceFrownIconSolidNotdog,
  },
  "pixel": {
    "regular": FaceFrownIconRegularPixel,
  },
  "sharp": {
    "light": FaceFrownIconLightSharp,
    "regular": FaceFrownIconRegularSharp,
    "solid": FaceFrownIconSolidSharp,
    "thin": FaceFrownIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceFrownIconLightSharpDuotone,
    "regular": FaceFrownIconRegularSharpDuotone,
    "solid": FaceFrownIconSolidSharpDuotone,
    "thin": FaceFrownIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": FaceFrownIconDuoRegularSlab,
    "press-duo-regular": FaceFrownIconPressDuoRegularSlab,
    "press-regular": FaceFrownIconPressRegularSlab,
    "regular": FaceFrownIconRegularSlab,
  },
  "thumbprint": {
    "light": FaceFrownIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": FaceFrownIconDuoSemiboldUtility,
    "fill-semibold": FaceFrownIconFillSemiboldUtility,
    "semibold": FaceFrownIconSemiboldUtility,
  },
  "vellum": {
    "solid": FaceFrownIconSolidVellum,
  },
  "whiteboard": {
    "semibold": FaceFrownIconSemiboldWhiteboard,
  },
};

export const FaceFrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
