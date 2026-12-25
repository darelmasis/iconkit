import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AngleUpIconRegular as AngleUpIconRegularChisel } from "../static/chisel/a.js";
import { AngleUpIconLight as AngleUpIconLightClassic, AngleUpIconRegular as AngleUpIconRegularClassic, AngleUpIconSolid as AngleUpIconSolidClassic, AngleUpIconThin as AngleUpIconThinClassic } from "../static/classic/a.js";
import { AngleUpIconLight as AngleUpIconLightDuotone, AngleUpIconRegular as AngleUpIconRegularDuotone, AngleUpIconThin as AngleUpIconThinDuotone } from "../static/duotone/a.js";
import { AngleUpIconSolid as AngleUpIconSolidEtch } from "../static/etch/a.js";
import { AngleUpIconThin as AngleUpIconThinGraphite } from "../static/graphite/a.js";
import { AngleUpIconDuoRegular as AngleUpIconDuoRegularJelly, AngleUpIconFillRegular as AngleUpIconFillRegularJelly, AngleUpIconRegular as AngleUpIconRegularJelly } from "../static/jelly/a.js";
import { AngleUpIconSolid as AngleUpIconSolidMosaic } from "../static/mosaic/a.js";
import { AngleUpIconDuoSolid as AngleUpIconDuoSolidNotdog, AngleUpIconSolid as AngleUpIconSolidNotdog } from "../static/notdog/a.js";
import { AngleUpIconRegular as AngleUpIconRegularPixel } from "../static/pixel/a.js";
import { AngleUpIconLight as AngleUpIconLightSharp, AngleUpIconRegular as AngleUpIconRegularSharp, AngleUpIconSolid as AngleUpIconSolidSharp, AngleUpIconThin as AngleUpIconThinSharp } from "../static/sharp/a.js";
import { AngleUpIconLight as AngleUpIconLightSharpDuotone, AngleUpIconRegular as AngleUpIconRegularSharpDuotone, AngleUpIconThin as AngleUpIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AngleUpIconDuoRegular as AngleUpIconDuoRegularSlab, AngleUpIconPressDuoRegular as AngleUpIconPressDuoRegularSlab, AngleUpIconPressRegular as AngleUpIconPressRegularSlab, AngleUpIconRegular as AngleUpIconRegularSlab } from "../static/slab/a.js";
import { AngleUpIconLight as AngleUpIconLightThumbprint } from "../static/thumbprint/a.js";
import { AngleUpIconDuoSemibold as AngleUpIconDuoSemiboldUtility, AngleUpIconFillSemibold as AngleUpIconFillSemiboldUtility, AngleUpIconSemibold as AngleUpIconSemiboldUtility } from "../static/utility/a.js";
import { AngleUpIconSolid as AngleUpIconSolidVellum } from "../static/vellum/a.js";
import { AngleUpIconSemibold as AngleUpIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": AngleUpIconRegularChisel,
  },
  "classic": {
    "light": AngleUpIconLightClassic,
    "regular": AngleUpIconRegularClassic,
    "solid": AngleUpIconSolidClassic,
    "thin": AngleUpIconThinClassic,
  },
  "duotone": {
    "light": AngleUpIconLightDuotone,
    "regular": AngleUpIconRegularDuotone,
    "thin": AngleUpIconThinDuotone,
  },
  "etch": {
    "solid": AngleUpIconSolidEtch,
  },
  "graphite": {
    "thin": AngleUpIconThinGraphite,
  },
  "jelly": {
    "duo-regular": AngleUpIconDuoRegularJelly,
    "fill-regular": AngleUpIconFillRegularJelly,
    "regular": AngleUpIconRegularJelly,
  },
  "mosaic": {
    "solid": AngleUpIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": AngleUpIconDuoSolidNotdog,
    "solid": AngleUpIconSolidNotdog,
  },
  "pixel": {
    "regular": AngleUpIconRegularPixel,
  },
  "sharp": {
    "light": AngleUpIconLightSharp,
    "regular": AngleUpIconRegularSharp,
    "solid": AngleUpIconSolidSharp,
    "thin": AngleUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": AngleUpIconLightSharpDuotone,
    "regular": AngleUpIconRegularSharpDuotone,
    "thin": AngleUpIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": AngleUpIconDuoRegularSlab,
    "press-duo-regular": AngleUpIconPressDuoRegularSlab,
    "press-regular": AngleUpIconPressRegularSlab,
    "regular": AngleUpIconRegularSlab,
  },
  "thumbprint": {
    "light": AngleUpIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": AngleUpIconDuoSemiboldUtility,
    "fill-semibold": AngleUpIconFillSemiboldUtility,
    "semibold": AngleUpIconSemiboldUtility,
  },
  "vellum": {
    "solid": AngleUpIconSolidVellum,
  },
  "whiteboard": {
    "semibold": AngleUpIconSemiboldWhiteboard,
  },
};

export const AngleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
