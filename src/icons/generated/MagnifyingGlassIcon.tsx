import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MagnifyingGlassIconRegular as MagnifyingGlassIconRegularChisel } from "../static/chisel/m.js";
import { MagnifyingGlassIconLight as MagnifyingGlassIconLightClassic, MagnifyingGlassIconRegular as MagnifyingGlassIconRegularClassic, MagnifyingGlassIconSolid as MagnifyingGlassIconSolidClassic, MagnifyingGlassIconThin as MagnifyingGlassIconThinClassic } from "../static/classic/m.js";
import { MagnifyingGlassIconDefault as MagnifyingGlassIconDefaultDuotone, MagnifyingGlassIconLight as MagnifyingGlassIconLightDuotone, MagnifyingGlassIconRegular as MagnifyingGlassIconRegularDuotone, MagnifyingGlassIconThin as MagnifyingGlassIconThinDuotone } from "../static/duotone/m.js";
import { MagnifyingGlassIconSolid as MagnifyingGlassIconSolidEtch } from "../static/etch/m.js";
import { MagnifyingGlassIconThin as MagnifyingGlassIconThinGraphite } from "../static/graphite/m.js";
import { MagnifyingGlassIconDuoRegular as MagnifyingGlassIconDuoRegularJelly, MagnifyingGlassIconFillRegular as MagnifyingGlassIconFillRegularJelly, MagnifyingGlassIconRegular as MagnifyingGlassIconRegularJelly } from "../static/jelly/m.js";
import { MagnifyingGlassIconSolid as MagnifyingGlassIconSolidMosaic } from "../static/mosaic/m.js";
import { MagnifyingGlassIconDuoSolid as MagnifyingGlassIconDuoSolidNotdog, MagnifyingGlassIconSolid as MagnifyingGlassIconSolidNotdog } from "../static/notdog/m.js";
import { MagnifyingGlassIconRegular as MagnifyingGlassIconRegularPixel } from "../static/pixel/m.js";
import { MagnifyingGlassIconLight as MagnifyingGlassIconLightSharp, MagnifyingGlassIconRegular as MagnifyingGlassIconRegularSharp, MagnifyingGlassIconSolid as MagnifyingGlassIconSolidSharp, MagnifyingGlassIconThin as MagnifyingGlassIconThinSharp } from "../static/sharp/m.js";
import { MagnifyingGlassIconLight as MagnifyingGlassIconLightSharpDuotone, MagnifyingGlassIconRegular as MagnifyingGlassIconRegularSharpDuotone, MagnifyingGlassIconSolid as MagnifyingGlassIconSolidSharpDuotone, MagnifyingGlassIconThin as MagnifyingGlassIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MagnifyingGlassIconDuoRegular as MagnifyingGlassIconDuoRegularSlab, MagnifyingGlassIconPressDuoRegular as MagnifyingGlassIconPressDuoRegularSlab, MagnifyingGlassIconPressRegular as MagnifyingGlassIconPressRegularSlab, MagnifyingGlassIconRegular as MagnifyingGlassIconRegularSlab } from "../static/slab/m.js";
import { MagnifyingGlassIconLight as MagnifyingGlassIconLightThumbprint } from "../static/thumbprint/m.js";
import { MagnifyingGlassIconDuoSemibold as MagnifyingGlassIconDuoSemiboldUtility, MagnifyingGlassIconFillSemibold as MagnifyingGlassIconFillSemiboldUtility, MagnifyingGlassIconSemibold as MagnifyingGlassIconSemiboldUtility } from "../static/utility/m.js";
import { MagnifyingGlassIconSolid as MagnifyingGlassIconSolidVellum } from "../static/vellum/m.js";
import { MagnifyingGlassIconSemibold as MagnifyingGlassIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": MagnifyingGlassIconRegularChisel,
  },
  "classic": {
    "light": MagnifyingGlassIconLightClassic,
    "regular": MagnifyingGlassIconRegularClassic,
    "solid": MagnifyingGlassIconSolidClassic,
    "thin": MagnifyingGlassIconThinClassic,
  },
  "duotone": {
    "default": MagnifyingGlassIconDefaultDuotone,
    "light": MagnifyingGlassIconLightDuotone,
    "regular": MagnifyingGlassIconRegularDuotone,
    "thin": MagnifyingGlassIconThinDuotone,
  },
  "etch": {
    "solid": MagnifyingGlassIconSolidEtch,
  },
  "graphite": {
    "thin": MagnifyingGlassIconThinGraphite,
  },
  "jelly": {
    "duo-regular": MagnifyingGlassIconDuoRegularJelly,
    "fill-regular": MagnifyingGlassIconFillRegularJelly,
    "regular": MagnifyingGlassIconRegularJelly,
  },
  "mosaic": {
    "solid": MagnifyingGlassIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": MagnifyingGlassIconDuoSolidNotdog,
    "solid": MagnifyingGlassIconSolidNotdog,
  },
  "pixel": {
    "regular": MagnifyingGlassIconRegularPixel,
  },
  "sharp": {
    "light": MagnifyingGlassIconLightSharp,
    "regular": MagnifyingGlassIconRegularSharp,
    "solid": MagnifyingGlassIconSolidSharp,
    "thin": MagnifyingGlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": MagnifyingGlassIconLightSharpDuotone,
    "regular": MagnifyingGlassIconRegularSharpDuotone,
    "solid": MagnifyingGlassIconSolidSharpDuotone,
    "thin": MagnifyingGlassIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": MagnifyingGlassIconDuoRegularSlab,
    "press-duo-regular": MagnifyingGlassIconPressDuoRegularSlab,
    "press-regular": MagnifyingGlassIconPressRegularSlab,
    "regular": MagnifyingGlassIconRegularSlab,
  },
  "thumbprint": {
    "light": MagnifyingGlassIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": MagnifyingGlassIconDuoSemiboldUtility,
    "fill-semibold": MagnifyingGlassIconFillSemiboldUtility,
    "semibold": MagnifyingGlassIconSemiboldUtility,
  },
  "vellum": {
    "solid": MagnifyingGlassIconSolidVellum,
  },
  "whiteboard": {
    "semibold": MagnifyingGlassIconSemiboldWhiteboard,
  },
};

export const MagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
