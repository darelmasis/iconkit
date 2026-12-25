import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SortIconRegular as SortIconRegularChisel } from "../static/chisel/s.js";
import { SortIconLight as SortIconLightClassic, SortIconRegular as SortIconRegularClassic, SortIconSolid as SortIconSolidClassic, SortIconThin as SortIconThinClassic } from "../static/classic/s.js";
import { SortIconDefault as SortIconDefaultDuotone, SortIconLight as SortIconLightDuotone, SortIconRegular as SortIconRegularDuotone, SortIconThin as SortIconThinDuotone } from "../static/duotone/s.js";
import { SortIconSolid as SortIconSolidEtch } from "../static/etch/s.js";
import { SortIconThin as SortIconThinGraphite } from "../static/graphite/s.js";
import { SortIconDuoRegular as SortIconDuoRegularJelly, SortIconFillRegular as SortIconFillRegularJelly, SortIconRegular as SortIconRegularJelly } from "../static/jelly/s.js";
import { SortIconSolid as SortIconSolidMosaic } from "../static/mosaic/s.js";
import { SortIconDuoSolid as SortIconDuoSolidNotdog, SortIconSolid as SortIconSolidNotdog } from "../static/notdog/s.js";
import { SortIconRegular as SortIconRegularPixel } from "../static/pixel/s.js";
import { SortIconLight as SortIconLightSharp, SortIconRegular as SortIconRegularSharp, SortIconSolid as SortIconSolidSharp, SortIconThin as SortIconThinSharp } from "../static/sharp/s.js";
import { SortIconLight as SortIconLightSharpDuotone, SortIconRegular as SortIconRegularSharpDuotone, SortIconSolid as SortIconSolidSharpDuotone, SortIconThin as SortIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SortIconDuoRegular as SortIconDuoRegularSlab, SortIconPressDuoRegular as SortIconPressDuoRegularSlab, SortIconPressRegular as SortIconPressRegularSlab, SortIconRegular as SortIconRegularSlab } from "../static/slab/s.js";
import { SortIconLight as SortIconLightThumbprint } from "../static/thumbprint/s.js";
import { SortIconDuoSemibold as SortIconDuoSemiboldUtility, SortIconFillSemibold as SortIconFillSemiboldUtility, SortIconSemibold as SortIconSemiboldUtility } from "../static/utility/s.js";
import { SortIconSolid as SortIconSolidVellum } from "../static/vellum/s.js";
import { SortIconSemibold as SortIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": SortIconRegularChisel,
  },
  "classic": {
    "light": SortIconLightClassic,
    "regular": SortIconRegularClassic,
    "solid": SortIconSolidClassic,
    "thin": SortIconThinClassic,
  },
  "duotone": {
    "default": SortIconDefaultDuotone,
    "light": SortIconLightDuotone,
    "regular": SortIconRegularDuotone,
    "thin": SortIconThinDuotone,
  },
  "etch": {
    "solid": SortIconSolidEtch,
  },
  "graphite": {
    "thin": SortIconThinGraphite,
  },
  "jelly": {
    "duo-regular": SortIconDuoRegularJelly,
    "fill-regular": SortIconFillRegularJelly,
    "regular": SortIconRegularJelly,
  },
  "mosaic": {
    "solid": SortIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": SortIconDuoSolidNotdog,
    "solid": SortIconSolidNotdog,
  },
  "pixel": {
    "regular": SortIconRegularPixel,
  },
  "sharp": {
    "light": SortIconLightSharp,
    "regular": SortIconRegularSharp,
    "solid": SortIconSolidSharp,
    "thin": SortIconThinSharp,
  },
  "sharp-duotone": {
    "light": SortIconLightSharpDuotone,
    "regular": SortIconRegularSharpDuotone,
    "solid": SortIconSolidSharpDuotone,
    "thin": SortIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": SortIconDuoRegularSlab,
    "press-duo-regular": SortIconPressDuoRegularSlab,
    "press-regular": SortIconPressRegularSlab,
    "regular": SortIconRegularSlab,
  },
  "thumbprint": {
    "light": SortIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": SortIconDuoSemiboldUtility,
    "fill-semibold": SortIconFillSemiboldUtility,
    "semibold": SortIconSemiboldUtility,
  },
  "vellum": {
    "solid": SortIconSolidVellum,
  },
  "whiteboard": {
    "semibold": SortIconSemiboldWhiteboard,
  },
};

export const SortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
