import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlaneIconRegular as PlaneIconRegularChisel } from "../static/chisel/p.js";
import { PlaneIconLight as PlaneIconLightClassic, PlaneIconRegular as PlaneIconRegularClassic, PlaneIconSolid as PlaneIconSolidClassic, PlaneIconThin as PlaneIconThinClassic } from "../static/classic/p.js";
import { PlaneIconDefault as PlaneIconDefaultDuotone, PlaneIconLight as PlaneIconLightDuotone, PlaneIconRegular as PlaneIconRegularDuotone, PlaneIconThin as PlaneIconThinDuotone } from "../static/duotone/p.js";
import { PlaneIconSolid as PlaneIconSolidEtch } from "../static/etch/p.js";
import { PlaneIconThin as PlaneIconThinGraphite } from "../static/graphite/p.js";
import { PlaneIconDuoRegular as PlaneIconDuoRegularJelly, PlaneIconFillRegular as PlaneIconFillRegularJelly, PlaneIconRegular as PlaneIconRegularJelly } from "../static/jelly/p.js";
import { PlaneIconSolid as PlaneIconSolidMosaic } from "../static/mosaic/p.js";
import { PlaneIconDuoSolid as PlaneIconDuoSolidNotdog, PlaneIconSolid as PlaneIconSolidNotdog } from "../static/notdog/p.js";
import { PlaneIconRegular as PlaneIconRegularPixel } from "../static/pixel/p.js";
import { PlaneIconLight as PlaneIconLightSharp, PlaneIconRegular as PlaneIconRegularSharp, PlaneIconSolid as PlaneIconSolidSharp, PlaneIconThin as PlaneIconThinSharp } from "../static/sharp/p.js";
import { PlaneIconLight as PlaneIconLightSharpDuotone, PlaneIconRegular as PlaneIconRegularSharpDuotone, PlaneIconSolid as PlaneIconSolidSharpDuotone, PlaneIconThin as PlaneIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PlaneIconDuoRegular as PlaneIconDuoRegularSlab, PlaneIconPressDuoRegular as PlaneIconPressDuoRegularSlab, PlaneIconPressRegular as PlaneIconPressRegularSlab, PlaneIconRegular as PlaneIconRegularSlab } from "../static/slab/p.js";
import { PlaneIconLight as PlaneIconLightThumbprint } from "../static/thumbprint/p.js";
import { PlaneIconDuoSemibold as PlaneIconDuoSemiboldUtility, PlaneIconFillSemibold as PlaneIconFillSemiboldUtility, PlaneIconSemibold as PlaneIconSemiboldUtility } from "../static/utility/p.js";
import { PlaneIconSolid as PlaneIconSolidVellum } from "../static/vellum/p.js";
import { PlaneIconSemibold as PlaneIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": PlaneIconRegularChisel,
  },
  "classic": {
    "light": PlaneIconLightClassic,
    "regular": PlaneIconRegularClassic,
    "solid": PlaneIconSolidClassic,
    "thin": PlaneIconThinClassic,
  },
  "duotone": {
    "default": PlaneIconDefaultDuotone,
    "light": PlaneIconLightDuotone,
    "regular": PlaneIconRegularDuotone,
    "thin": PlaneIconThinDuotone,
  },
  "etch": {
    "solid": PlaneIconSolidEtch,
  },
  "graphite": {
    "thin": PlaneIconThinGraphite,
  },
  "jelly": {
    "duo-regular": PlaneIconDuoRegularJelly,
    "fill-regular": PlaneIconFillRegularJelly,
    "regular": PlaneIconRegularJelly,
  },
  "mosaic": {
    "solid": PlaneIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": PlaneIconDuoSolidNotdog,
    "solid": PlaneIconSolidNotdog,
  },
  "pixel": {
    "regular": PlaneIconRegularPixel,
  },
  "sharp": {
    "light": PlaneIconLightSharp,
    "regular": PlaneIconRegularSharp,
    "solid": PlaneIconSolidSharp,
    "thin": PlaneIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlaneIconLightSharpDuotone,
    "regular": PlaneIconRegularSharpDuotone,
    "solid": PlaneIconSolidSharpDuotone,
    "thin": PlaneIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": PlaneIconDuoRegularSlab,
    "press-duo-regular": PlaneIconPressDuoRegularSlab,
    "press-regular": PlaneIconPressRegularSlab,
    "regular": PlaneIconRegularSlab,
  },
  "thumbprint": {
    "light": PlaneIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": PlaneIconDuoSemiboldUtility,
    "fill-semibold": PlaneIconFillSemiboldUtility,
    "semibold": PlaneIconSemiboldUtility,
  },
  "vellum": {
    "solid": PlaneIconSolidVellum,
  },
  "whiteboard": {
    "semibold": PlaneIconSemiboldWhiteboard,
  },
};

export const PlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
