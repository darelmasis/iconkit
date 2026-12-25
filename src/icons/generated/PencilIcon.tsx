import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PencilIconRegular as PencilIconRegularChisel } from "../static/chisel/p.js";
import { PencilIconLight as PencilIconLightClassic, PencilIconRegular as PencilIconRegularClassic, PencilIconSolid as PencilIconSolidClassic, PencilIconThin as PencilIconThinClassic } from "../static/classic/p.js";
import { PencilIconDefault as PencilIconDefaultDuotone, PencilIconLight as PencilIconLightDuotone, PencilIconRegular as PencilIconRegularDuotone, PencilIconThin as PencilIconThinDuotone } from "../static/duotone/p.js";
import { PencilIconSolid as PencilIconSolidEtch } from "../static/etch/p.js";
import { PencilIconThin as PencilIconThinGraphite } from "../static/graphite/p.js";
import { PencilIconDuoRegular as PencilIconDuoRegularJelly, PencilIconFillRegular as PencilIconFillRegularJelly, PencilIconRegular as PencilIconRegularJelly } from "../static/jelly/p.js";
import { PencilIconSolid as PencilIconSolidMosaic } from "../static/mosaic/p.js";
import { PencilIconDuoSolid as PencilIconDuoSolidNotdog, PencilIconSolid as PencilIconSolidNotdog } from "../static/notdog/p.js";
import { PencilIconRegular as PencilIconRegularPixel } from "../static/pixel/p.js";
import { PencilIconLight as PencilIconLightSharp, PencilIconRegular as PencilIconRegularSharp, PencilIconSolid as PencilIconSolidSharp, PencilIconThin as PencilIconThinSharp } from "../static/sharp/p.js";
import { PencilIconLight as PencilIconLightSharpDuotone, PencilIconRegular as PencilIconRegularSharpDuotone, PencilIconSolid as PencilIconSolidSharpDuotone, PencilIconThin as PencilIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PencilIconDuoRegular as PencilIconDuoRegularSlab, PencilIconPressDuoRegular as PencilIconPressDuoRegularSlab, PencilIconPressRegular as PencilIconPressRegularSlab, PencilIconRegular as PencilIconRegularSlab } from "../static/slab/p.js";
import { PencilIconLight as PencilIconLightThumbprint } from "../static/thumbprint/p.js";
import { PencilIconDuoSemibold as PencilIconDuoSemiboldUtility, PencilIconFillSemibold as PencilIconFillSemiboldUtility, PencilIconSemibold as PencilIconSemiboldUtility } from "../static/utility/p.js";
import { PencilIconSolid as PencilIconSolidVellum } from "../static/vellum/p.js";
import { PencilIconSemibold as PencilIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": PencilIconRegularChisel,
  },
  "classic": {
    "light": PencilIconLightClassic,
    "regular": PencilIconRegularClassic,
    "solid": PencilIconSolidClassic,
    "thin": PencilIconThinClassic,
  },
  "duotone": {
    "default": PencilIconDefaultDuotone,
    "light": PencilIconLightDuotone,
    "regular": PencilIconRegularDuotone,
    "thin": PencilIconThinDuotone,
  },
  "etch": {
    "solid": PencilIconSolidEtch,
  },
  "graphite": {
    "thin": PencilIconThinGraphite,
  },
  "jelly": {
    "duo-regular": PencilIconDuoRegularJelly,
    "fill-regular": PencilIconFillRegularJelly,
    "regular": PencilIconRegularJelly,
  },
  "mosaic": {
    "solid": PencilIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": PencilIconDuoSolidNotdog,
    "solid": PencilIconSolidNotdog,
  },
  "pixel": {
    "regular": PencilIconRegularPixel,
  },
  "sharp": {
    "light": PencilIconLightSharp,
    "regular": PencilIconRegularSharp,
    "solid": PencilIconSolidSharp,
    "thin": PencilIconThinSharp,
  },
  "sharp-duotone": {
    "light": PencilIconLightSharpDuotone,
    "regular": PencilIconRegularSharpDuotone,
    "solid": PencilIconSolidSharpDuotone,
    "thin": PencilIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": PencilIconDuoRegularSlab,
    "press-duo-regular": PencilIconPressDuoRegularSlab,
    "press-regular": PencilIconPressRegularSlab,
    "regular": PencilIconRegularSlab,
  },
  "thumbprint": {
    "light": PencilIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": PencilIconDuoSemiboldUtility,
    "fill-semibold": PencilIconFillSemiboldUtility,
    "semibold": PencilIconSemiboldUtility,
  },
  "vellum": {
    "solid": PencilIconSolidVellum,
  },
  "whiteboard": {
    "semibold": PencilIconSemiboldWhiteboard,
  },
};

export const PencilIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
