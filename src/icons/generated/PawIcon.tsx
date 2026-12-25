import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PawIconRegular as PawIconRegularChisel } from "../static/chisel/p.js";
import { PawIconLight as PawIconLightClassic, PawIconRegular as PawIconRegularClassic, PawIconSolid as PawIconSolidClassic, PawIconThin as PawIconThinClassic } from "../static/classic/p.js";
import { PawIconDefault as PawIconDefaultDuotone, PawIconLight as PawIconLightDuotone, PawIconRegular as PawIconRegularDuotone, PawIconThin as PawIconThinDuotone } from "../static/duotone/p.js";
import { PawIconSolid as PawIconSolidEtch } from "../static/etch/p.js";
import { PawIconThin as PawIconThinGraphite } from "../static/graphite/p.js";
import { PawIconDuoRegular as PawIconDuoRegularJelly, PawIconFillRegular as PawIconFillRegularJelly, PawIconRegular as PawIconRegularJelly } from "../static/jelly/p.js";
import { PawIconSolid as PawIconSolidMosaic } from "../static/mosaic/p.js";
import { PawIconDuoSolid as PawIconDuoSolidNotdog, PawIconSolid as PawIconSolidNotdog } from "../static/notdog/p.js";
import { PawIconRegular as PawIconRegularPixel } from "../static/pixel/p.js";
import { PawIconLight as PawIconLightSharp, PawIconRegular as PawIconRegularSharp, PawIconSolid as PawIconSolidSharp, PawIconThin as PawIconThinSharp } from "../static/sharp/p.js";
import { PawIconLight as PawIconLightSharpDuotone, PawIconRegular as PawIconRegularSharpDuotone, PawIconSolid as PawIconSolidSharpDuotone, PawIconThin as PawIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PawIconDuoRegular as PawIconDuoRegularSlab, PawIconPressDuoRegular as PawIconPressDuoRegularSlab, PawIconPressRegular as PawIconPressRegularSlab, PawIconRegular as PawIconRegularSlab } from "../static/slab/p.js";
import { PawIconLight as PawIconLightThumbprint } from "../static/thumbprint/p.js";
import { PawIconDuoSemibold as PawIconDuoSemiboldUtility, PawIconFillSemibold as PawIconFillSemiboldUtility, PawIconSemibold as PawIconSemiboldUtility } from "../static/utility/p.js";
import { PawIconSolid as PawIconSolidVellum } from "../static/vellum/p.js";
import { PawIconSemibold as PawIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": PawIconRegularChisel,
  },
  "classic": {
    "light": PawIconLightClassic,
    "regular": PawIconRegularClassic,
    "solid": PawIconSolidClassic,
    "thin": PawIconThinClassic,
  },
  "duotone": {
    "default": PawIconDefaultDuotone,
    "light": PawIconLightDuotone,
    "regular": PawIconRegularDuotone,
    "thin": PawIconThinDuotone,
  },
  "etch": {
    "solid": PawIconSolidEtch,
  },
  "graphite": {
    "thin": PawIconThinGraphite,
  },
  "jelly": {
    "duo-regular": PawIconDuoRegularJelly,
    "fill-regular": PawIconFillRegularJelly,
    "regular": PawIconRegularJelly,
  },
  "mosaic": {
    "solid": PawIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": PawIconDuoSolidNotdog,
    "solid": PawIconSolidNotdog,
  },
  "pixel": {
    "regular": PawIconRegularPixel,
  },
  "sharp": {
    "light": PawIconLightSharp,
    "regular": PawIconRegularSharp,
    "solid": PawIconSolidSharp,
    "thin": PawIconThinSharp,
  },
  "sharp-duotone": {
    "light": PawIconLightSharpDuotone,
    "regular": PawIconRegularSharpDuotone,
    "solid": PawIconSolidSharpDuotone,
    "thin": PawIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": PawIconDuoRegularSlab,
    "press-duo-regular": PawIconPressDuoRegularSlab,
    "press-regular": PawIconPressRegularSlab,
    "regular": PawIconRegularSlab,
  },
  "thumbprint": {
    "light": PawIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": PawIconDuoSemiboldUtility,
    "fill-semibold": PawIconFillSemiboldUtility,
    "semibold": PawIconSemiboldUtility,
  },
  "vellum": {
    "solid": PawIconSolidVellum,
  },
  "whiteboard": {
    "semibold": PawIconSemiboldWhiteboard,
  },
};

export const PawIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
