import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AngleLeftIconRegular as AngleLeftIconRegularChisel } from "../static/chisel/a.js";
import { AngleLeftIconLight as AngleLeftIconLightClassic, AngleLeftIconRegular as AngleLeftIconRegularClassic, AngleLeftIconSolid as AngleLeftIconSolidClassic, AngleLeftIconThin as AngleLeftIconThinClassic } from "../static/classic/a.js";
import { AngleLeftIconLight as AngleLeftIconLightDuotone, AngleLeftIconRegular as AngleLeftIconRegularDuotone, AngleLeftIconThin as AngleLeftIconThinDuotone } from "../static/duotone/a.js";
import { AngleLeftIconSolid as AngleLeftIconSolidEtch } from "../static/etch/a.js";
import { AngleLeftIconThin as AngleLeftIconThinGraphite } from "../static/graphite/a.js";
import { AngleLeftIconDuoRegular as AngleLeftIconDuoRegularJelly, AngleLeftIconFillRegular as AngleLeftIconFillRegularJelly, AngleLeftIconRegular as AngleLeftIconRegularJelly } from "../static/jelly/a.js";
import { AngleLeftIconSolid as AngleLeftIconSolidMosaic } from "../static/mosaic/a.js";
import { AngleLeftIconDuoSolid as AngleLeftIconDuoSolidNotdog, AngleLeftIconSolid as AngleLeftIconSolidNotdog } from "../static/notdog/a.js";
import { AngleLeftIconRegular as AngleLeftIconRegularPixel } from "../static/pixel/a.js";
import { AngleLeftIconLight as AngleLeftIconLightSharp, AngleLeftIconRegular as AngleLeftIconRegularSharp, AngleLeftIconSolid as AngleLeftIconSolidSharp, AngleLeftIconThin as AngleLeftIconThinSharp } from "../static/sharp/a.js";
import { AngleLeftIconLight as AngleLeftIconLightSharpDuotone, AngleLeftIconRegular as AngleLeftIconRegularSharpDuotone, AngleLeftIconThin as AngleLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AngleLeftIconDuoRegular as AngleLeftIconDuoRegularSlab, AngleLeftIconPressDuoRegular as AngleLeftIconPressDuoRegularSlab, AngleLeftIconPressRegular as AngleLeftIconPressRegularSlab, AngleLeftIconRegular as AngleLeftIconRegularSlab } from "../static/slab/a.js";
import { AngleLeftIconLight as AngleLeftIconLightThumbprint } from "../static/thumbprint/a.js";
import { AngleLeftIconDuoSemibold as AngleLeftIconDuoSemiboldUtility, AngleLeftIconFillSemibold as AngleLeftIconFillSemiboldUtility, AngleLeftIconSemibold as AngleLeftIconSemiboldUtility } from "../static/utility/a.js";
import { AngleLeftIconSolid as AngleLeftIconSolidVellum } from "../static/vellum/a.js";
import { AngleLeftIconSemibold as AngleLeftIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": AngleLeftIconRegularChisel,
  },
  "classic": {
    "light": AngleLeftIconLightClassic,
    "regular": AngleLeftIconRegularClassic,
    "solid": AngleLeftIconSolidClassic,
    "thin": AngleLeftIconThinClassic,
  },
  "duotone": {
    "light": AngleLeftIconLightDuotone,
    "regular": AngleLeftIconRegularDuotone,
    "thin": AngleLeftIconThinDuotone,
  },
  "etch": {
    "solid": AngleLeftIconSolidEtch,
  },
  "graphite": {
    "thin": AngleLeftIconThinGraphite,
  },
  "jelly": {
    "duo-regular": AngleLeftIconDuoRegularJelly,
    "fill-regular": AngleLeftIconFillRegularJelly,
    "regular": AngleLeftIconRegularJelly,
  },
  "mosaic": {
    "solid": AngleLeftIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": AngleLeftIconDuoSolidNotdog,
    "solid": AngleLeftIconSolidNotdog,
  },
  "pixel": {
    "regular": AngleLeftIconRegularPixel,
  },
  "sharp": {
    "light": AngleLeftIconLightSharp,
    "regular": AngleLeftIconRegularSharp,
    "solid": AngleLeftIconSolidSharp,
    "thin": AngleLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": AngleLeftIconLightSharpDuotone,
    "regular": AngleLeftIconRegularSharpDuotone,
    "thin": AngleLeftIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": AngleLeftIconDuoRegularSlab,
    "press-duo-regular": AngleLeftIconPressDuoRegularSlab,
    "press-regular": AngleLeftIconPressRegularSlab,
    "regular": AngleLeftIconRegularSlab,
  },
  "thumbprint": {
    "light": AngleLeftIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": AngleLeftIconDuoSemiboldUtility,
    "fill-semibold": AngleLeftIconFillSemiboldUtility,
    "semibold": AngleLeftIconSemiboldUtility,
  },
  "vellum": {
    "solid": AngleLeftIconSolidVellum,
  },
  "whiteboard": {
    "semibold": AngleLeftIconSemiboldWhiteboard,
  },
};

export const AngleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
