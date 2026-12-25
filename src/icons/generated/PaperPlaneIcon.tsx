import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PaperPlaneIconRegular as PaperPlaneIconRegularChisel } from "../static/chisel/p.js";
import { PaperPlaneIconLight as PaperPlaneIconLightClassic, PaperPlaneIconRegular as PaperPlaneIconRegularClassic, PaperPlaneIconSolid as PaperPlaneIconSolidClassic, PaperPlaneIconThin as PaperPlaneIconThinClassic } from "../static/classic/p.js";
import { PaperPlaneIconDefault as PaperPlaneIconDefaultDuotone, PaperPlaneIconLight as PaperPlaneIconLightDuotone, PaperPlaneIconRegular as PaperPlaneIconRegularDuotone, PaperPlaneIconThin as PaperPlaneIconThinDuotone } from "../static/duotone/p.js";
import { PaperPlaneIconSolid as PaperPlaneIconSolidEtch } from "../static/etch/p.js";
import { PaperPlaneIconThin as PaperPlaneIconThinGraphite } from "../static/graphite/p.js";
import { PaperPlaneIconDuoRegular as PaperPlaneIconDuoRegularJelly, PaperPlaneIconFillRegular as PaperPlaneIconFillRegularJelly, PaperPlaneIconRegular as PaperPlaneIconRegularJelly } from "../static/jelly/p.js";
import { PaperPlaneIconSolid as PaperPlaneIconSolidMosaic } from "../static/mosaic/p.js";
import { PaperPlaneIconDuoSolid as PaperPlaneIconDuoSolidNotdog, PaperPlaneIconSolid as PaperPlaneIconSolidNotdog } from "../static/notdog/p.js";
import { PaperPlaneIconRegular as PaperPlaneIconRegularPixel } from "../static/pixel/p.js";
import { PaperPlaneIconLight as PaperPlaneIconLightSharp, PaperPlaneIconRegular as PaperPlaneIconRegularSharp, PaperPlaneIconSolid as PaperPlaneIconSolidSharp, PaperPlaneIconThin as PaperPlaneIconThinSharp } from "../static/sharp/p.js";
import { PaperPlaneIconLight as PaperPlaneIconLightSharpDuotone, PaperPlaneIconRegular as PaperPlaneIconRegularSharpDuotone, PaperPlaneIconSolid as PaperPlaneIconSolidSharpDuotone, PaperPlaneIconThin as PaperPlaneIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PaperPlaneIconDuoRegular as PaperPlaneIconDuoRegularSlab, PaperPlaneIconPressDuoRegular as PaperPlaneIconPressDuoRegularSlab, PaperPlaneIconPressRegular as PaperPlaneIconPressRegularSlab, PaperPlaneIconRegular as PaperPlaneIconRegularSlab } from "../static/slab/p.js";
import { PaperPlaneIconLight as PaperPlaneIconLightThumbprint } from "../static/thumbprint/p.js";
import { PaperPlaneIconDuoSemibold as PaperPlaneIconDuoSemiboldUtility, PaperPlaneIconFillSemibold as PaperPlaneIconFillSemiboldUtility, PaperPlaneIconSemibold as PaperPlaneIconSemiboldUtility } from "../static/utility/p.js";
import { PaperPlaneIconSolid as PaperPlaneIconSolidVellum } from "../static/vellum/p.js";
import { PaperPlaneIconSemibold as PaperPlaneIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": PaperPlaneIconRegularChisel,
  },
  "classic": {
    "light": PaperPlaneIconLightClassic,
    "regular": PaperPlaneIconRegularClassic,
    "solid": PaperPlaneIconSolidClassic,
    "thin": PaperPlaneIconThinClassic,
  },
  "duotone": {
    "default": PaperPlaneIconDefaultDuotone,
    "light": PaperPlaneIconLightDuotone,
    "regular": PaperPlaneIconRegularDuotone,
    "thin": PaperPlaneIconThinDuotone,
  },
  "etch": {
    "solid": PaperPlaneIconSolidEtch,
  },
  "graphite": {
    "thin": PaperPlaneIconThinGraphite,
  },
  "jelly": {
    "duo-regular": PaperPlaneIconDuoRegularJelly,
    "fill-regular": PaperPlaneIconFillRegularJelly,
    "regular": PaperPlaneIconRegularJelly,
  },
  "mosaic": {
    "solid": PaperPlaneIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": PaperPlaneIconDuoSolidNotdog,
    "solid": PaperPlaneIconSolidNotdog,
  },
  "pixel": {
    "regular": PaperPlaneIconRegularPixel,
  },
  "sharp": {
    "light": PaperPlaneIconLightSharp,
    "regular": PaperPlaneIconRegularSharp,
    "solid": PaperPlaneIconSolidSharp,
    "thin": PaperPlaneIconThinSharp,
  },
  "sharp-duotone": {
    "light": PaperPlaneIconLightSharpDuotone,
    "regular": PaperPlaneIconRegularSharpDuotone,
    "solid": PaperPlaneIconSolidSharpDuotone,
    "thin": PaperPlaneIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": PaperPlaneIconDuoRegularSlab,
    "press-duo-regular": PaperPlaneIconPressDuoRegularSlab,
    "press-regular": PaperPlaneIconPressRegularSlab,
    "regular": PaperPlaneIconRegularSlab,
  },
  "thumbprint": {
    "light": PaperPlaneIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": PaperPlaneIconDuoSemiboldUtility,
    "fill-semibold": PaperPlaneIconFillSemiboldUtility,
    "semibold": PaperPlaneIconSemiboldUtility,
  },
  "vellum": {
    "solid": PaperPlaneIconSolidVellum,
  },
  "whiteboard": {
    "semibold": PaperPlaneIconSemiboldWhiteboard,
  },
};

export const PaperPlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
