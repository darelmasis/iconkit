import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationDotIconRegular as LocationDotIconRegularChisel } from "../static/chisel/l.js";
import { LocationDotIconLight as LocationDotIconLightClassic, LocationDotIconRegular as LocationDotIconRegularClassic, LocationDotIconSolid as LocationDotIconSolidClassic, LocationDotIconThin as LocationDotIconThinClassic } from "../static/classic/l.js";
import { LocationDotIconDefault as LocationDotIconDefaultDuotone, LocationDotIconLight as LocationDotIconLightDuotone, LocationDotIconRegular as LocationDotIconRegularDuotone, LocationDotIconThin as LocationDotIconThinDuotone } from "../static/duotone/l.js";
import { LocationDotIconSolid as LocationDotIconSolidEtch } from "../static/etch/l.js";
import { LocationDotIconThin as LocationDotIconThinGraphite } from "../static/graphite/l.js";
import { LocationDotIconDuoRegular as LocationDotIconDuoRegularJelly, LocationDotIconFillRegular as LocationDotIconFillRegularJelly, LocationDotIconRegular as LocationDotIconRegularJelly } from "../static/jelly/l.js";
import { LocationDotIconSolid as LocationDotIconSolidMosaic } from "../static/mosaic/l.js";
import { LocationDotIconDuoSolid as LocationDotIconDuoSolidNotdog, LocationDotIconSolid as LocationDotIconSolidNotdog } from "../static/notdog/l.js";
import { LocationDotIconRegular as LocationDotIconRegularPixel } from "../static/pixel/l.js";
import { LocationDotIconLight as LocationDotIconLightSharp, LocationDotIconRegular as LocationDotIconRegularSharp, LocationDotIconSolid as LocationDotIconSolidSharp, LocationDotIconThin as LocationDotIconThinSharp } from "../static/sharp/l.js";
import { LocationDotIconLight as LocationDotIconLightSharpDuotone, LocationDotIconRegular as LocationDotIconRegularSharpDuotone, LocationDotIconSolid as LocationDotIconSolidSharpDuotone, LocationDotIconThin as LocationDotIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LocationDotIconDuoRegular as LocationDotIconDuoRegularSlab, LocationDotIconPressDuoRegular as LocationDotIconPressDuoRegularSlab, LocationDotIconPressRegular as LocationDotIconPressRegularSlab, LocationDotIconRegular as LocationDotIconRegularSlab } from "../static/slab/l.js";
import { LocationDotIconLight as LocationDotIconLightThumbprint } from "../static/thumbprint/l.js";
import { LocationDotIconDuoSemibold as LocationDotIconDuoSemiboldUtility, LocationDotIconFillSemibold as LocationDotIconFillSemiboldUtility, LocationDotIconSemibold as LocationDotIconSemiboldUtility } from "../static/utility/l.js";
import { LocationDotIconSolid as LocationDotIconSolidVellum } from "../static/vellum/l.js";
import { LocationDotIconSemibold as LocationDotIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": LocationDotIconRegularChisel,
  },
  "classic": {
    "light": LocationDotIconLightClassic,
    "regular": LocationDotIconRegularClassic,
    "solid": LocationDotIconSolidClassic,
    "thin": LocationDotIconThinClassic,
  },
  "duotone": {
    "default": LocationDotIconDefaultDuotone,
    "light": LocationDotIconLightDuotone,
    "regular": LocationDotIconRegularDuotone,
    "thin": LocationDotIconThinDuotone,
  },
  "etch": {
    "solid": LocationDotIconSolidEtch,
  },
  "graphite": {
    "thin": LocationDotIconThinGraphite,
  },
  "jelly": {
    "duo-regular": LocationDotIconDuoRegularJelly,
    "fill-regular": LocationDotIconFillRegularJelly,
    "regular": LocationDotIconRegularJelly,
  },
  "mosaic": {
    "solid": LocationDotIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": LocationDotIconDuoSolidNotdog,
    "solid": LocationDotIconSolidNotdog,
  },
  "pixel": {
    "regular": LocationDotIconRegularPixel,
  },
  "sharp": {
    "light": LocationDotIconLightSharp,
    "regular": LocationDotIconRegularSharp,
    "solid": LocationDotIconSolidSharp,
    "thin": LocationDotIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationDotIconLightSharpDuotone,
    "regular": LocationDotIconRegularSharpDuotone,
    "solid": LocationDotIconSolidSharpDuotone,
    "thin": LocationDotIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": LocationDotIconDuoRegularSlab,
    "press-duo-regular": LocationDotIconPressDuoRegularSlab,
    "press-regular": LocationDotIconPressRegularSlab,
    "regular": LocationDotIconRegularSlab,
  },
  "thumbprint": {
    "light": LocationDotIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": LocationDotIconDuoSemiboldUtility,
    "fill-semibold": LocationDotIconFillSemiboldUtility,
    "semibold": LocationDotIconSemiboldUtility,
  },
  "vellum": {
    "solid": LocationDotIconSolidVellum,
  },
  "whiteboard": {
    "semibold": LocationDotIconSemiboldWhiteboard,
  },
};

export const LocationDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
