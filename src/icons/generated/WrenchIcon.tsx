import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WrenchIconRegular as WrenchIconRegularChisel } from "../static/chisel/w.js";
import { WrenchIconLight as WrenchIconLightClassic, WrenchIconRegular as WrenchIconRegularClassic, WrenchIconSolid as WrenchIconSolidClassic, WrenchIconThin as WrenchIconThinClassic } from "../static/classic/w.js";
import { WrenchIconDefault as WrenchIconDefaultDuotone, WrenchIconLight as WrenchIconLightDuotone, WrenchIconRegular as WrenchIconRegularDuotone, WrenchIconThin as WrenchIconThinDuotone } from "../static/duotone/w.js";
import { WrenchIconSolid as WrenchIconSolidEtch } from "../static/etch/w.js";
import { WrenchIconThin as WrenchIconThinGraphite } from "../static/graphite/w.js";
import { WrenchIconDuoRegular as WrenchIconDuoRegularJelly, WrenchIconFillRegular as WrenchIconFillRegularJelly, WrenchIconRegular as WrenchIconRegularJelly } from "../static/jelly/w.js";
import { WrenchIconSolid as WrenchIconSolidMosaic } from "../static/mosaic/w.js";
import { WrenchIconDuoSolid as WrenchIconDuoSolidNotdog, WrenchIconSolid as WrenchIconSolidNotdog } from "../static/notdog/w.js";
import { WrenchIconRegular as WrenchIconRegularPixel } from "../static/pixel/w.js";
import { WrenchIconLight as WrenchIconLightSharp, WrenchIconRegular as WrenchIconRegularSharp, WrenchIconSolid as WrenchIconSolidSharp, WrenchIconThin as WrenchIconThinSharp } from "../static/sharp/w.js";
import { WrenchIconLight as WrenchIconLightSharpDuotone, WrenchIconRegular as WrenchIconRegularSharpDuotone, WrenchIconSolid as WrenchIconSolidSharpDuotone, WrenchIconThin as WrenchIconThinSharpDuotone } from "../static/sharp-duotone/w.js";
import { WrenchIconDuoRegular as WrenchIconDuoRegularSlab, WrenchIconPressDuoRegular as WrenchIconPressDuoRegularSlab, WrenchIconPressRegular as WrenchIconPressRegularSlab, WrenchIconRegular as WrenchIconRegularSlab } from "../static/slab/w.js";
import { WrenchIconLight as WrenchIconLightThumbprint } from "../static/thumbprint/w.js";
import { WrenchIconDuoSemibold as WrenchIconDuoSemiboldUtility, WrenchIconFillSemibold as WrenchIconFillSemiboldUtility, WrenchIconSemibold as WrenchIconSemiboldUtility } from "../static/utility/w.js";
import { WrenchIconSolid as WrenchIconSolidVellum } from "../static/vellum/w.js";
import { WrenchIconSemibold as WrenchIconSemiboldWhiteboard } from "../static/whiteboard/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": WrenchIconRegularChisel,
  },
  "classic": {
    "light": WrenchIconLightClassic,
    "regular": WrenchIconRegularClassic,
    "solid": WrenchIconSolidClassic,
    "thin": WrenchIconThinClassic,
  },
  "duotone": {
    "default": WrenchIconDefaultDuotone,
    "light": WrenchIconLightDuotone,
    "regular": WrenchIconRegularDuotone,
    "thin": WrenchIconThinDuotone,
  },
  "etch": {
    "solid": WrenchIconSolidEtch,
  },
  "graphite": {
    "thin": WrenchIconThinGraphite,
  },
  "jelly": {
    "duo-regular": WrenchIconDuoRegularJelly,
    "fill-regular": WrenchIconFillRegularJelly,
    "regular": WrenchIconRegularJelly,
  },
  "mosaic": {
    "solid": WrenchIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": WrenchIconDuoSolidNotdog,
    "solid": WrenchIconSolidNotdog,
  },
  "pixel": {
    "regular": WrenchIconRegularPixel,
  },
  "sharp": {
    "light": WrenchIconLightSharp,
    "regular": WrenchIconRegularSharp,
    "solid": WrenchIconSolidSharp,
    "thin": WrenchIconThinSharp,
  },
  "sharp-duotone": {
    "light": WrenchIconLightSharpDuotone,
    "regular": WrenchIconRegularSharpDuotone,
    "solid": WrenchIconSolidSharpDuotone,
    "thin": WrenchIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": WrenchIconDuoRegularSlab,
    "press-duo-regular": WrenchIconPressDuoRegularSlab,
    "press-regular": WrenchIconPressRegularSlab,
    "regular": WrenchIconRegularSlab,
  },
  "thumbprint": {
    "light": WrenchIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": WrenchIconDuoSemiboldUtility,
    "fill-semibold": WrenchIconFillSemiboldUtility,
    "semibold": WrenchIconSemiboldUtility,
  },
  "vellum": {
    "solid": WrenchIconSolidVellum,
  },
  "whiteboard": {
    "semibold": WrenchIconSemiboldWhiteboard,
  },
};

export const WrenchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
