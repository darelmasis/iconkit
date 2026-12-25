import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AngleRightIconRegular as AngleRightIconRegularChisel } from "../static/chisel/a.js";
import { AngleRightIconLight as AngleRightIconLightClassic, AngleRightIconRegular as AngleRightIconRegularClassic, AngleRightIconSolid as AngleRightIconSolidClassic, AngleRightIconThin as AngleRightIconThinClassic } from "../static/classic/a.js";
import { AngleRightIconLight as AngleRightIconLightDuotone, AngleRightIconRegular as AngleRightIconRegularDuotone, AngleRightIconThin as AngleRightIconThinDuotone } from "../static/duotone/a.js";
import { AngleRightIconSolid as AngleRightIconSolidEtch } from "../static/etch/a.js";
import { AngleRightIconThin as AngleRightIconThinGraphite } from "../static/graphite/a.js";
import { AngleRightIconDuoRegular as AngleRightIconDuoRegularJelly, AngleRightIconFillRegular as AngleRightIconFillRegularJelly, AngleRightIconRegular as AngleRightIconRegularJelly } from "../static/jelly/a.js";
import { AngleRightIconSolid as AngleRightIconSolidMosaic } from "../static/mosaic/a.js";
import { AngleRightIconDuoSolid as AngleRightIconDuoSolidNotdog, AngleRightIconSolid as AngleRightIconSolidNotdog } from "../static/notdog/a.js";
import { AngleRightIconRegular as AngleRightIconRegularPixel } from "../static/pixel/a.js";
import { AngleRightIconLight as AngleRightIconLightSharp, AngleRightIconRegular as AngleRightIconRegularSharp, AngleRightIconSolid as AngleRightIconSolidSharp, AngleRightIconThin as AngleRightIconThinSharp } from "../static/sharp/a.js";
import { AngleRightIconLight as AngleRightIconLightSharpDuotone, AngleRightIconRegular as AngleRightIconRegularSharpDuotone, AngleRightIconThin as AngleRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AngleRightIconDuoRegular as AngleRightIconDuoRegularSlab, AngleRightIconPressDuoRegular as AngleRightIconPressDuoRegularSlab, AngleRightIconPressRegular as AngleRightIconPressRegularSlab, AngleRightIconRegular as AngleRightIconRegularSlab } from "../static/slab/a.js";
import { AngleRightIconLight as AngleRightIconLightThumbprint } from "../static/thumbprint/a.js";
import { AngleRightIconDuoSemibold as AngleRightIconDuoSemiboldUtility, AngleRightIconFillSemibold as AngleRightIconFillSemiboldUtility, AngleRightIconSemibold as AngleRightIconSemiboldUtility } from "../static/utility/a.js";
import { AngleRightIconSolid as AngleRightIconSolidVellum } from "../static/vellum/a.js";
import { AngleRightIconSemibold as AngleRightIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": AngleRightIconRegularChisel,
  },
  "classic": {
    "light": AngleRightIconLightClassic,
    "regular": AngleRightIconRegularClassic,
    "solid": AngleRightIconSolidClassic,
    "thin": AngleRightIconThinClassic,
  },
  "duotone": {
    "light": AngleRightIconLightDuotone,
    "regular": AngleRightIconRegularDuotone,
    "thin": AngleRightIconThinDuotone,
  },
  "etch": {
    "solid": AngleRightIconSolidEtch,
  },
  "graphite": {
    "thin": AngleRightIconThinGraphite,
  },
  "jelly": {
    "duo-regular": AngleRightIconDuoRegularJelly,
    "fill-regular": AngleRightIconFillRegularJelly,
    "regular": AngleRightIconRegularJelly,
  },
  "mosaic": {
    "solid": AngleRightIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": AngleRightIconDuoSolidNotdog,
    "solid": AngleRightIconSolidNotdog,
  },
  "pixel": {
    "regular": AngleRightIconRegularPixel,
  },
  "sharp": {
    "light": AngleRightIconLightSharp,
    "regular": AngleRightIconRegularSharp,
    "solid": AngleRightIconSolidSharp,
    "thin": AngleRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": AngleRightIconLightSharpDuotone,
    "regular": AngleRightIconRegularSharpDuotone,
    "thin": AngleRightIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": AngleRightIconDuoRegularSlab,
    "press-duo-regular": AngleRightIconPressDuoRegularSlab,
    "press-regular": AngleRightIconPressRegularSlab,
    "regular": AngleRightIconRegularSlab,
  },
  "thumbprint": {
    "light": AngleRightIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": AngleRightIconDuoSemiboldUtility,
    "fill-semibold": AngleRightIconFillSemiboldUtility,
    "semibold": AngleRightIconSemiboldUtility,
  },
  "vellum": {
    "solid": AngleRightIconSolidVellum,
  },
  "whiteboard": {
    "semibold": AngleRightIconSemiboldWhiteboard,
  },
};

export const AngleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
