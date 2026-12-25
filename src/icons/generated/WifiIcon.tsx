import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WifiIconRegular as WifiIconRegularChisel } from "../static/chisel/w.js";
import { WifiIconLight as WifiIconLightClassic, WifiIconRegular as WifiIconRegularClassic, WifiIconSolid as WifiIconSolidClassic, WifiIconThin as WifiIconThinClassic } from "../static/classic/w.js";
import { WifiIconDefault as WifiIconDefaultDuotone, WifiIconLight as WifiIconLightDuotone, WifiIconRegular as WifiIconRegularDuotone, WifiIconThin as WifiIconThinDuotone } from "../static/duotone/w.js";
import { WifiIconSolid as WifiIconSolidEtch } from "../static/etch/w.js";
import { WifiIconThin as WifiIconThinGraphite } from "../static/graphite/w.js";
import { WifiIconDuoRegular as WifiIconDuoRegularJelly, WifiIconFillRegular as WifiIconFillRegularJelly, WifiIconRegular as WifiIconRegularJelly } from "../static/jelly/w.js";
import { WifiIconSolid as WifiIconSolidMosaic } from "../static/mosaic/w.js";
import { WifiIconDuoSolid as WifiIconDuoSolidNotdog, WifiIconSolid as WifiIconSolidNotdog } from "../static/notdog/w.js";
import { WifiIconRegular as WifiIconRegularPixel } from "../static/pixel/w.js";
import { WifiIconLight as WifiIconLightSharp, WifiIconRegular as WifiIconRegularSharp, WifiIconSolid as WifiIconSolidSharp, WifiIconThin as WifiIconThinSharp } from "../static/sharp/w.js";
import { WifiIconLight as WifiIconLightSharpDuotone, WifiIconRegular as WifiIconRegularSharpDuotone, WifiIconSolid as WifiIconSolidSharpDuotone, WifiIconThin as WifiIconThinSharpDuotone } from "../static/sharp-duotone/w.js";
import { WifiIconDuoRegular as WifiIconDuoRegularSlab, WifiIconPressDuoRegular as WifiIconPressDuoRegularSlab, WifiIconPressRegular as WifiIconPressRegularSlab, WifiIconRegular as WifiIconRegularSlab } from "../static/slab/w.js";
import { WifiIconLight as WifiIconLightThumbprint } from "../static/thumbprint/w.js";
import { WifiIconDuoSemibold as WifiIconDuoSemiboldUtility, WifiIconFillSemibold as WifiIconFillSemiboldUtility, WifiIconSemibold as WifiIconSemiboldUtility } from "../static/utility/w.js";
import { WifiIconSolid as WifiIconSolidVellum } from "../static/vellum/w.js";
import { WifiIconSemibold as WifiIconSemiboldWhiteboard } from "../static/whiteboard/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": WifiIconRegularChisel,
  },
  "classic": {
    "light": WifiIconLightClassic,
    "regular": WifiIconRegularClassic,
    "solid": WifiIconSolidClassic,
    "thin": WifiIconThinClassic,
  },
  "duotone": {
    "default": WifiIconDefaultDuotone,
    "light": WifiIconLightDuotone,
    "regular": WifiIconRegularDuotone,
    "thin": WifiIconThinDuotone,
  },
  "etch": {
    "solid": WifiIconSolidEtch,
  },
  "graphite": {
    "thin": WifiIconThinGraphite,
  },
  "jelly": {
    "duo-regular": WifiIconDuoRegularJelly,
    "fill-regular": WifiIconFillRegularJelly,
    "regular": WifiIconRegularJelly,
  },
  "mosaic": {
    "solid": WifiIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": WifiIconDuoSolidNotdog,
    "solid": WifiIconSolidNotdog,
  },
  "pixel": {
    "regular": WifiIconRegularPixel,
  },
  "sharp": {
    "light": WifiIconLightSharp,
    "regular": WifiIconRegularSharp,
    "solid": WifiIconSolidSharp,
    "thin": WifiIconThinSharp,
  },
  "sharp-duotone": {
    "light": WifiIconLightSharpDuotone,
    "regular": WifiIconRegularSharpDuotone,
    "solid": WifiIconSolidSharpDuotone,
    "thin": WifiIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": WifiIconDuoRegularSlab,
    "press-duo-regular": WifiIconPressDuoRegularSlab,
    "press-regular": WifiIconPressRegularSlab,
    "regular": WifiIconRegularSlab,
  },
  "thumbprint": {
    "light": WifiIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": WifiIconDuoSemiboldUtility,
    "fill-semibold": WifiIconFillSemiboldUtility,
    "semibold": WifiIconSemiboldUtility,
  },
  "vellum": {
    "solid": WifiIconSolidVellum,
  },
  "whiteboard": {
    "semibold": WifiIconSemiboldWhiteboard,
  },
};

export const WifiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
