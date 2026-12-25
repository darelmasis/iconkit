import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationArrowIconRegular as LocationArrowIconRegularChisel } from "../static/chisel/l.js";
import { LocationArrowIconLight as LocationArrowIconLightClassic, LocationArrowIconRegular as LocationArrowIconRegularClassic, LocationArrowIconSolid as LocationArrowIconSolidClassic, LocationArrowIconThin as LocationArrowIconThinClassic } from "../static/classic/l.js";
import { LocationArrowIconLight as LocationArrowIconLightDuotone, LocationArrowIconRegular as LocationArrowIconRegularDuotone, LocationArrowIconThin as LocationArrowIconThinDuotone } from "../static/duotone/l.js";
import { LocationArrowIconSolid as LocationArrowIconSolidEtch } from "../static/etch/l.js";
import { LocationArrowIconThin as LocationArrowIconThinGraphite } from "../static/graphite/l.js";
import { LocationArrowIconDuoRegular as LocationArrowIconDuoRegularJelly, LocationArrowIconFillRegular as LocationArrowIconFillRegularJelly, LocationArrowIconRegular as LocationArrowIconRegularJelly } from "../static/jelly/l.js";
import { LocationArrowIconSolid as LocationArrowIconSolidMosaic } from "../static/mosaic/l.js";
import { LocationArrowIconDuoSolid as LocationArrowIconDuoSolidNotdog, LocationArrowIconSolid as LocationArrowIconSolidNotdog } from "../static/notdog/l.js";
import { LocationArrowIconRegular as LocationArrowIconRegularPixel } from "../static/pixel/l.js";
import { LocationArrowIconLight as LocationArrowIconLightSharp, LocationArrowIconRegular as LocationArrowIconRegularSharp, LocationArrowIconSolid as LocationArrowIconSolidSharp, LocationArrowIconThin as LocationArrowIconThinSharp } from "../static/sharp/l.js";
import { LocationArrowIconLight as LocationArrowIconLightSharpDuotone, LocationArrowIconRegular as LocationArrowIconRegularSharpDuotone, LocationArrowIconThin as LocationArrowIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LocationArrowIconDuoRegular as LocationArrowIconDuoRegularSlab, LocationArrowIconPressDuoRegular as LocationArrowIconPressDuoRegularSlab, LocationArrowIconPressRegular as LocationArrowIconPressRegularSlab, LocationArrowIconRegular as LocationArrowIconRegularSlab } from "../static/slab/l.js";
import { LocationArrowIconLight as LocationArrowIconLightThumbprint } from "../static/thumbprint/l.js";
import { LocationArrowIconDuoSemibold as LocationArrowIconDuoSemiboldUtility, LocationArrowIconFillSemibold as LocationArrowIconFillSemiboldUtility, LocationArrowIconSemibold as LocationArrowIconSemiboldUtility } from "../static/utility/l.js";
import { LocationArrowIconSolid as LocationArrowIconSolidVellum } from "../static/vellum/l.js";
import { LocationArrowIconSemibold as LocationArrowIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": LocationArrowIconRegularChisel,
  },
  "classic": {
    "light": LocationArrowIconLightClassic,
    "regular": LocationArrowIconRegularClassic,
    "solid": LocationArrowIconSolidClassic,
    "thin": LocationArrowIconThinClassic,
  },
  "duotone": {
    "light": LocationArrowIconLightDuotone,
    "regular": LocationArrowIconRegularDuotone,
    "thin": LocationArrowIconThinDuotone,
  },
  "etch": {
    "solid": LocationArrowIconSolidEtch,
  },
  "graphite": {
    "thin": LocationArrowIconThinGraphite,
  },
  "jelly": {
    "duo-regular": LocationArrowIconDuoRegularJelly,
    "fill-regular": LocationArrowIconFillRegularJelly,
    "regular": LocationArrowIconRegularJelly,
  },
  "mosaic": {
    "solid": LocationArrowIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": LocationArrowIconDuoSolidNotdog,
    "solid": LocationArrowIconSolidNotdog,
  },
  "pixel": {
    "regular": LocationArrowIconRegularPixel,
  },
  "sharp": {
    "light": LocationArrowIconLightSharp,
    "regular": LocationArrowIconRegularSharp,
    "solid": LocationArrowIconSolidSharp,
    "thin": LocationArrowIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationArrowIconLightSharpDuotone,
    "regular": LocationArrowIconRegularSharpDuotone,
    "thin": LocationArrowIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": LocationArrowIconDuoRegularSlab,
    "press-duo-regular": LocationArrowIconPressDuoRegularSlab,
    "press-regular": LocationArrowIconPressRegularSlab,
    "regular": LocationArrowIconRegularSlab,
  },
  "thumbprint": {
    "light": LocationArrowIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": LocationArrowIconDuoSemiboldUtility,
    "fill-semibold": LocationArrowIconFillSemiboldUtility,
    "semibold": LocationArrowIconSemiboldUtility,
  },
  "vellum": {
    "solid": LocationArrowIconSolidVellum,
  },
  "whiteboard": {
    "semibold": LocationArrowIconSemiboldWhiteboard,
  },
};

export const LocationArrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
