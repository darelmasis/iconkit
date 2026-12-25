import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WheelchairIconRegular as WheelchairIconRegularChisel } from "../static/chisel/w.js";
import { WheelchairIconLight as WheelchairIconLightClassic, WheelchairIconRegular as WheelchairIconRegularClassic, WheelchairIconSolid as WheelchairIconSolidClassic, WheelchairIconThin as WheelchairIconThinClassic } from "../static/classic/w.js";
import { WheelchairIconDefault as WheelchairIconDefaultDuotone, WheelchairIconLight as WheelchairIconLightDuotone, WheelchairIconRegular as WheelchairIconRegularDuotone, WheelchairIconThin as WheelchairIconThinDuotone } from "../static/duotone/w.js";
import { WheelchairIconSolid as WheelchairIconSolidEtch } from "../static/etch/w.js";
import { WheelchairIconThin as WheelchairIconThinGraphite } from "../static/graphite/w.js";
import { WheelchairIconSolid as WheelchairIconSolidMosaic } from "../static/mosaic/w.js";
import { WheelchairIconDuoSolid as WheelchairIconDuoSolidNotdog, WheelchairIconSolid as WheelchairIconSolidNotdog } from "../static/notdog/w.js";
import { WheelchairIconRegular as WheelchairIconRegularPixel } from "../static/pixel/w.js";
import { WheelchairIconLight as WheelchairIconLightSharp, WheelchairIconRegular as WheelchairIconRegularSharp, WheelchairIconSolid as WheelchairIconSolidSharp, WheelchairIconThin as WheelchairIconThinSharp } from "../static/sharp/w.js";
import { WheelchairIconLight as WheelchairIconLightSharpDuotone, WheelchairIconRegular as WheelchairIconRegularSharpDuotone, WheelchairIconSolid as WheelchairIconSolidSharpDuotone, WheelchairIconThin as WheelchairIconThinSharpDuotone } from "../static/sharp-duotone/w.js";
import { WheelchairIconDuoRegular as WheelchairIconDuoRegularSlab, WheelchairIconPressDuoRegular as WheelchairIconPressDuoRegularSlab, WheelchairIconPressRegular as WheelchairIconPressRegularSlab, WheelchairIconRegular as WheelchairIconRegularSlab } from "../static/slab/w.js";
import { WheelchairIconLight as WheelchairIconLightThumbprint } from "../static/thumbprint/w.js";
import { WheelchairIconDuoSemibold as WheelchairIconDuoSemiboldUtility, WheelchairIconFillSemibold as WheelchairIconFillSemiboldUtility, WheelchairIconSemibold as WheelchairIconSemiboldUtility } from "../static/utility/w.js";
import { WheelchairIconSolid as WheelchairIconSolidVellum } from "../static/vellum/w.js";
import { WheelchairIconSemibold as WheelchairIconSemiboldWhiteboard } from "../static/whiteboard/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": WheelchairIconRegularChisel,
  },
  "classic": {
    "light": WheelchairIconLightClassic,
    "regular": WheelchairIconRegularClassic,
    "solid": WheelchairIconSolidClassic,
    "thin": WheelchairIconThinClassic,
  },
  "duotone": {
    "default": WheelchairIconDefaultDuotone,
    "light": WheelchairIconLightDuotone,
    "regular": WheelchairIconRegularDuotone,
    "thin": WheelchairIconThinDuotone,
  },
  "etch": {
    "solid": WheelchairIconSolidEtch,
  },
  "graphite": {
    "thin": WheelchairIconThinGraphite,
  },
  "mosaic": {
    "solid": WheelchairIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": WheelchairIconDuoSolidNotdog,
    "solid": WheelchairIconSolidNotdog,
  },
  "pixel": {
    "regular": WheelchairIconRegularPixel,
  },
  "sharp": {
    "light": WheelchairIconLightSharp,
    "regular": WheelchairIconRegularSharp,
    "solid": WheelchairIconSolidSharp,
    "thin": WheelchairIconThinSharp,
  },
  "sharp-duotone": {
    "light": WheelchairIconLightSharpDuotone,
    "regular": WheelchairIconRegularSharpDuotone,
    "solid": WheelchairIconSolidSharpDuotone,
    "thin": WheelchairIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": WheelchairIconDuoRegularSlab,
    "press-duo-regular": WheelchairIconPressDuoRegularSlab,
    "press-regular": WheelchairIconPressRegularSlab,
    "regular": WheelchairIconRegularSlab,
  },
  "thumbprint": {
    "light": WheelchairIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": WheelchairIconDuoSemiboldUtility,
    "fill-semibold": WheelchairIconFillSemiboldUtility,
    "semibold": WheelchairIconSemiboldUtility,
  },
  "vellum": {
    "solid": WheelchairIconSolidVellum,
  },
  "whiteboard": {
    "semibold": WheelchairIconSemiboldWhiteboard,
  },
};

export const WheelchairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
