import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AngleDownIconRegular as AngleDownIconRegularChisel } from "../static/chisel/a.js";
import { AngleDownIconLight as AngleDownIconLightClassic, AngleDownIconRegular as AngleDownIconRegularClassic, AngleDownIconSolid as AngleDownIconSolidClassic, AngleDownIconThin as AngleDownIconThinClassic } from "../static/classic/a.js";
import { AngleDownIconLight as AngleDownIconLightDuotone, AngleDownIconRegular as AngleDownIconRegularDuotone, AngleDownIconThin as AngleDownIconThinDuotone } from "../static/duotone/a.js";
import { AngleDownIconSolid as AngleDownIconSolidEtch } from "../static/etch/a.js";
import { AngleDownIconThin as AngleDownIconThinGraphite } from "../static/graphite/a.js";
import { AngleDownIconDuoRegular as AngleDownIconDuoRegularJelly, AngleDownIconFillRegular as AngleDownIconFillRegularJelly, AngleDownIconRegular as AngleDownIconRegularJelly } from "../static/jelly/a.js";
import { AngleDownIconSolid as AngleDownIconSolidMosaic } from "../static/mosaic/a.js";
import { AngleDownIconDuoSolid as AngleDownIconDuoSolidNotdog, AngleDownIconSolid as AngleDownIconSolidNotdog } from "../static/notdog/a.js";
import { AngleDownIconRegular as AngleDownIconRegularPixel } from "../static/pixel/a.js";
import { AngleDownIconLight as AngleDownIconLightSharp, AngleDownIconRegular as AngleDownIconRegularSharp, AngleDownIconSolid as AngleDownIconSolidSharp, AngleDownIconThin as AngleDownIconThinSharp } from "../static/sharp/a.js";
import { AngleDownIconLight as AngleDownIconLightSharpDuotone, AngleDownIconRegular as AngleDownIconRegularSharpDuotone, AngleDownIconThin as AngleDownIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AngleDownIconDuoRegular as AngleDownIconDuoRegularSlab, AngleDownIconPressDuoRegular as AngleDownIconPressDuoRegularSlab, AngleDownIconPressRegular as AngleDownIconPressRegularSlab, AngleDownIconRegular as AngleDownIconRegularSlab } from "../static/slab/a.js";
import { AngleDownIconLight as AngleDownIconLightThumbprint } from "../static/thumbprint/a.js";
import { AngleDownIconDuoSemibold as AngleDownIconDuoSemiboldUtility, AngleDownIconFillSemibold as AngleDownIconFillSemiboldUtility, AngleDownIconSemibold as AngleDownIconSemiboldUtility } from "../static/utility/a.js";
import { AngleDownIconSolid as AngleDownIconSolidVellum } from "../static/vellum/a.js";
import { AngleDownIconSemibold as AngleDownIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": AngleDownIconRegularChisel,
  },
  "classic": {
    "light": AngleDownIconLightClassic,
    "regular": AngleDownIconRegularClassic,
    "solid": AngleDownIconSolidClassic,
    "thin": AngleDownIconThinClassic,
  },
  "duotone": {
    "light": AngleDownIconLightDuotone,
    "regular": AngleDownIconRegularDuotone,
    "thin": AngleDownIconThinDuotone,
  },
  "etch": {
    "solid": AngleDownIconSolidEtch,
  },
  "graphite": {
    "thin": AngleDownIconThinGraphite,
  },
  "jelly": {
    "duo-regular": AngleDownIconDuoRegularJelly,
    "fill-regular": AngleDownIconFillRegularJelly,
    "regular": AngleDownIconRegularJelly,
  },
  "mosaic": {
    "solid": AngleDownIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": AngleDownIconDuoSolidNotdog,
    "solid": AngleDownIconSolidNotdog,
  },
  "pixel": {
    "regular": AngleDownIconRegularPixel,
  },
  "sharp": {
    "light": AngleDownIconLightSharp,
    "regular": AngleDownIconRegularSharp,
    "solid": AngleDownIconSolidSharp,
    "thin": AngleDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": AngleDownIconLightSharpDuotone,
    "regular": AngleDownIconRegularSharpDuotone,
    "thin": AngleDownIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": AngleDownIconDuoRegularSlab,
    "press-duo-regular": AngleDownIconPressDuoRegularSlab,
    "press-regular": AngleDownIconPressRegularSlab,
    "regular": AngleDownIconRegularSlab,
  },
  "thumbprint": {
    "light": AngleDownIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": AngleDownIconDuoSemiboldUtility,
    "fill-semibold": AngleDownIconFillSemiboldUtility,
    "semibold": AngleDownIconSemiboldUtility,
  },
  "vellum": {
    "solid": AngleDownIconSolidVellum,
  },
  "whiteboard": {
    "semibold": AngleDownIconSemiboldWhiteboard,
  },
};

export const AngleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
