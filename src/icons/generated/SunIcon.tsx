import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SunIconRegular as SunIconRegularChisel } from "../static/chisel/s.js";
import { SunIconLight as SunIconLightClassic, SunIconRegular as SunIconRegularClassic, SunIconSolid as SunIconSolidClassic, SunIconThin as SunIconThinClassic } from "../static/classic/s.js";
import { SunIconDefault as SunIconDefaultDuotone, SunIconLight as SunIconLightDuotone, SunIconRegular as SunIconRegularDuotone, SunIconThin as SunIconThinDuotone } from "../static/duotone/s.js";
import { SunIconSolid as SunIconSolidEtch } from "../static/etch/s.js";
import { SunIconThin as SunIconThinGraphite } from "../static/graphite/s.js";
import { SunIconDuoRegular as SunIconDuoRegularJelly, SunIconFillRegular as SunIconFillRegularJelly, SunIconRegular as SunIconRegularJelly } from "../static/jelly/s.js";
import { SunIconSolid as SunIconSolidMosaic } from "../static/mosaic/s.js";
import { SunIconDuoSolid as SunIconDuoSolidNotdog, SunIconSolid as SunIconSolidNotdog } from "../static/notdog/s.js";
import { SunIconRegular as SunIconRegularPixel } from "../static/pixel/s.js";
import { SunIconLight as SunIconLightSharp, SunIconRegular as SunIconRegularSharp, SunIconSolid as SunIconSolidSharp, SunIconThin as SunIconThinSharp } from "../static/sharp/s.js";
import { SunIconLight as SunIconLightSharpDuotone, SunIconRegular as SunIconRegularSharpDuotone, SunIconSolid as SunIconSolidSharpDuotone, SunIconThin as SunIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SunIconDuoRegular as SunIconDuoRegularSlab, SunIconPressDuoRegular as SunIconPressDuoRegularSlab, SunIconPressRegular as SunIconPressRegularSlab, SunIconRegular as SunIconRegularSlab } from "../static/slab/s.js";
import { SunIconLight as SunIconLightThumbprint } from "../static/thumbprint/s.js";
import { SunIconDuoSemibold as SunIconDuoSemiboldUtility, SunIconFillSemibold as SunIconFillSemiboldUtility, SunIconSemibold as SunIconSemiboldUtility } from "../static/utility/s.js";
import { SunIconSolid as SunIconSolidVellum } from "../static/vellum/s.js";
import { SunIconSemibold as SunIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": SunIconRegularChisel,
  },
  "classic": {
    "light": SunIconLightClassic,
    "regular": SunIconRegularClassic,
    "solid": SunIconSolidClassic,
    "thin": SunIconThinClassic,
  },
  "duotone": {
    "default": SunIconDefaultDuotone,
    "light": SunIconLightDuotone,
    "regular": SunIconRegularDuotone,
    "thin": SunIconThinDuotone,
  },
  "etch": {
    "solid": SunIconSolidEtch,
  },
  "graphite": {
    "thin": SunIconThinGraphite,
  },
  "jelly": {
    "duo-regular": SunIconDuoRegularJelly,
    "fill-regular": SunIconFillRegularJelly,
    "regular": SunIconRegularJelly,
  },
  "mosaic": {
    "solid": SunIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": SunIconDuoSolidNotdog,
    "solid": SunIconSolidNotdog,
  },
  "pixel": {
    "regular": SunIconRegularPixel,
  },
  "sharp": {
    "light": SunIconLightSharp,
    "regular": SunIconRegularSharp,
    "solid": SunIconSolidSharp,
    "thin": SunIconThinSharp,
  },
  "sharp-duotone": {
    "light": SunIconLightSharpDuotone,
    "regular": SunIconRegularSharpDuotone,
    "solid": SunIconSolidSharpDuotone,
    "thin": SunIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": SunIconDuoRegularSlab,
    "press-duo-regular": SunIconPressDuoRegularSlab,
    "press-regular": SunIconPressRegularSlab,
    "regular": SunIconRegularSlab,
  },
  "thumbprint": {
    "light": SunIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": SunIconDuoSemiboldUtility,
    "fill-semibold": SunIconFillSemiboldUtility,
    "semibold": SunIconSemiboldUtility,
  },
  "vellum": {
    "solid": SunIconSolidVellum,
  },
  "whiteboard": {
    "semibold": SunIconSemiboldWhiteboard,
  },
};

export const SunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
