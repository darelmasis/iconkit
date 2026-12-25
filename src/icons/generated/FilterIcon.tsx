import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilterIconRegular as FilterIconRegularChisel } from "../static/chisel/f.js";
import { FilterIconLight as FilterIconLightClassic, FilterIconRegular as FilterIconRegularClassic, FilterIconSolid as FilterIconSolidClassic, FilterIconThin as FilterIconThinClassic } from "../static/classic/f.js";
import { FilterIconDefault as FilterIconDefaultDuotone, FilterIconLight as FilterIconLightDuotone, FilterIconRegular as FilterIconRegularDuotone, FilterIconThin as FilterIconThinDuotone } from "../static/duotone/f.js";
import { FilterIconSolid as FilterIconSolidEtch } from "../static/etch/f.js";
import { FilterIconThin as FilterIconThinGraphite } from "../static/graphite/f.js";
import { FilterIconDuoRegular as FilterIconDuoRegularJelly, FilterIconFillRegular as FilterIconFillRegularJelly, FilterIconRegular as FilterIconRegularJelly } from "../static/jelly/f.js";
import { FilterIconSolid as FilterIconSolidMosaic } from "../static/mosaic/f.js";
import { FilterIconDuoSolid as FilterIconDuoSolidNotdog, FilterIconSolid as FilterIconSolidNotdog } from "../static/notdog/f.js";
import { FilterIconRegular as FilterIconRegularPixel } from "../static/pixel/f.js";
import { FilterIconLight as FilterIconLightSharp, FilterIconRegular as FilterIconRegularSharp, FilterIconSolid as FilterIconSolidSharp, FilterIconThin as FilterIconThinSharp } from "../static/sharp/f.js";
import { FilterIconLight as FilterIconLightSharpDuotone, FilterIconRegular as FilterIconRegularSharpDuotone, FilterIconSolid as FilterIconSolidSharpDuotone, FilterIconThin as FilterIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FilterIconDuoRegular as FilterIconDuoRegularSlab, FilterIconPressDuoRegular as FilterIconPressDuoRegularSlab, FilterIconPressRegular as FilterIconPressRegularSlab, FilterIconRegular as FilterIconRegularSlab } from "../static/slab/f.js";
import { FilterIconLight as FilterIconLightThumbprint } from "../static/thumbprint/f.js";
import { FilterIconDuoSemibold as FilterIconDuoSemiboldUtility, FilterIconFillSemibold as FilterIconFillSemiboldUtility, FilterIconSemibold as FilterIconSemiboldUtility } from "../static/utility/f.js";
import { FilterIconSolid as FilterIconSolidVellum } from "../static/vellum/f.js";
import { FilterIconSemibold as FilterIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": FilterIconRegularChisel,
  },
  "classic": {
    "light": FilterIconLightClassic,
    "regular": FilterIconRegularClassic,
    "solid": FilterIconSolidClassic,
    "thin": FilterIconThinClassic,
  },
  "duotone": {
    "default": FilterIconDefaultDuotone,
    "light": FilterIconLightDuotone,
    "regular": FilterIconRegularDuotone,
    "thin": FilterIconThinDuotone,
  },
  "etch": {
    "solid": FilterIconSolidEtch,
  },
  "graphite": {
    "thin": FilterIconThinGraphite,
  },
  "jelly": {
    "duo-regular": FilterIconDuoRegularJelly,
    "fill-regular": FilterIconFillRegularJelly,
    "regular": FilterIconRegularJelly,
  },
  "mosaic": {
    "solid": FilterIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": FilterIconDuoSolidNotdog,
    "solid": FilterIconSolidNotdog,
  },
  "pixel": {
    "regular": FilterIconRegularPixel,
  },
  "sharp": {
    "light": FilterIconLightSharp,
    "regular": FilterIconRegularSharp,
    "solid": FilterIconSolidSharp,
    "thin": FilterIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilterIconLightSharpDuotone,
    "regular": FilterIconRegularSharpDuotone,
    "solid": FilterIconSolidSharpDuotone,
    "thin": FilterIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": FilterIconDuoRegularSlab,
    "press-duo-regular": FilterIconPressDuoRegularSlab,
    "press-regular": FilterIconPressRegularSlab,
    "regular": FilterIconRegularSlab,
  },
  "thumbprint": {
    "light": FilterIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": FilterIconDuoSemiboldUtility,
    "fill-semibold": FilterIconFillSemiboldUtility,
    "semibold": FilterIconSemiboldUtility,
  },
  "vellum": {
    "solid": FilterIconSolidVellum,
  },
  "whiteboard": {
    "semibold": FilterIconSemiboldWhiteboard,
  },
};

export const FilterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
