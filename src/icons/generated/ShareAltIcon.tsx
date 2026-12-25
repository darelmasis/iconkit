import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShareAltIconRegular as ShareAltIconRegularChisel } from "../static/chisel/s.js";
import { ShareAltIconLight as ShareAltIconLightClassic, ShareAltIconRegular as ShareAltIconRegularClassic, ShareAltIconSolid as ShareAltIconSolidClassic, ShareAltIconThin as ShareAltIconThinClassic } from "../static/classic/s.js";
import { ShareAltIconDefault as ShareAltIconDefaultDuotone, ShareAltIconLight as ShareAltIconLightDuotone, ShareAltIconRegular as ShareAltIconRegularDuotone, ShareAltIconThin as ShareAltIconThinDuotone } from "../static/duotone/s.js";
import { ShareAltIconSolid as ShareAltIconSolidEtch } from "../static/etch/s.js";
import { ShareAltIconThin as ShareAltIconThinGraphite } from "../static/graphite/s.js";
import { ShareAltIconDuoRegular as ShareAltIconDuoRegularJelly, ShareAltIconFillRegular as ShareAltIconFillRegularJelly, ShareAltIconRegular as ShareAltIconRegularJelly } from "../static/jelly/s.js";
import { ShareAltIconSolid as ShareAltIconSolidMosaic } from "../static/mosaic/s.js";
import { ShareAltIconDuoSolid as ShareAltIconDuoSolidNotdog, ShareAltIconSolid as ShareAltIconSolidNotdog } from "../static/notdog/s.js";
import { ShareAltIconRegular as ShareAltIconRegularPixel } from "../static/pixel/s.js";
import { ShareAltIconLight as ShareAltIconLightSharp, ShareAltIconRegular as ShareAltIconRegularSharp, ShareAltIconSolid as ShareAltIconSolidSharp, ShareAltIconThin as ShareAltIconThinSharp } from "../static/sharp/s.js";
import { ShareAltIconLight as ShareAltIconLightSharpDuotone, ShareAltIconRegular as ShareAltIconRegularSharpDuotone, ShareAltIconSolid as ShareAltIconSolidSharpDuotone, ShareAltIconThin as ShareAltIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { ShareAltIconDuoRegular as ShareAltIconDuoRegularSlab, ShareAltIconPressDuoRegular as ShareAltIconPressDuoRegularSlab, ShareAltIconPressRegular as ShareAltIconPressRegularSlab, ShareAltIconRegular as ShareAltIconRegularSlab } from "../static/slab/s.js";
import { ShareAltIconLight as ShareAltIconLightThumbprint } from "../static/thumbprint/s.js";
import { ShareAltIconDuoSemibold as ShareAltIconDuoSemiboldUtility, ShareAltIconFillSemibold as ShareAltIconFillSemiboldUtility, ShareAltIconSemibold as ShareAltIconSemiboldUtility } from "../static/utility/s.js";
import { ShareAltIconSolid as ShareAltIconSolidVellum } from "../static/vellum/s.js";
import { ShareAltIconSemibold as ShareAltIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ShareAltIconRegularChisel,
  },
  "classic": {
    "light": ShareAltIconLightClassic,
    "regular": ShareAltIconRegularClassic,
    "solid": ShareAltIconSolidClassic,
    "thin": ShareAltIconThinClassic,
  },
  "duotone": {
    "default": ShareAltIconDefaultDuotone,
    "light": ShareAltIconLightDuotone,
    "regular": ShareAltIconRegularDuotone,
    "thin": ShareAltIconThinDuotone,
  },
  "etch": {
    "solid": ShareAltIconSolidEtch,
  },
  "graphite": {
    "thin": ShareAltIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ShareAltIconDuoRegularJelly,
    "fill-regular": ShareAltIconFillRegularJelly,
    "regular": ShareAltIconRegularJelly,
  },
  "mosaic": {
    "solid": ShareAltIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ShareAltIconDuoSolidNotdog,
    "solid": ShareAltIconSolidNotdog,
  },
  "pixel": {
    "regular": ShareAltIconRegularPixel,
  },
  "sharp": {
    "light": ShareAltIconLightSharp,
    "regular": ShareAltIconRegularSharp,
    "solid": ShareAltIconSolidSharp,
    "thin": ShareAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShareAltIconLightSharpDuotone,
    "regular": ShareAltIconRegularSharpDuotone,
    "solid": ShareAltIconSolidSharpDuotone,
    "thin": ShareAltIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ShareAltIconDuoRegularSlab,
    "press-duo-regular": ShareAltIconPressDuoRegularSlab,
    "press-regular": ShareAltIconPressRegularSlab,
    "regular": ShareAltIconRegularSlab,
  },
  "thumbprint": {
    "light": ShareAltIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ShareAltIconDuoSemiboldUtility,
    "fill-semibold": ShareAltIconFillSemiboldUtility,
    "semibold": ShareAltIconSemiboldUtility,
  },
  "vellum": {
    "solid": ShareAltIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ShareAltIconSemiboldWhiteboard,
  },
};

export const ShareAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
