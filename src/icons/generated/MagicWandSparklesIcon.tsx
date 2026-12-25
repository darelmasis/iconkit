import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MagicWandSparklesIconRegular as MagicWandSparklesIconRegularChisel } from "../static/chisel/m.js";
import { MagicWandSparklesIconLight as MagicWandSparklesIconLightClassic, MagicWandSparklesIconRegular as MagicWandSparklesIconRegularClassic, MagicWandSparklesIconSolid as MagicWandSparklesIconSolidClassic, MagicWandSparklesIconThin as MagicWandSparklesIconThinClassic } from "../static/classic/m.js";
import { MagicWandSparklesIconDefault as MagicWandSparklesIconDefaultDuotone, MagicWandSparklesIconLight as MagicWandSparklesIconLightDuotone, MagicWandSparklesIconRegular as MagicWandSparklesIconRegularDuotone, MagicWandSparklesIconThin as MagicWandSparklesIconThinDuotone } from "../static/duotone/m.js";
import { MagicWandSparklesIconSolid as MagicWandSparklesIconSolidEtch } from "../static/etch/m.js";
import { MagicWandSparklesIconThin as MagicWandSparklesIconThinGraphite } from "../static/graphite/m.js";
import { MagicWandSparklesIconDuoRegular as MagicWandSparklesIconDuoRegularJelly, MagicWandSparklesIconFillRegular as MagicWandSparklesIconFillRegularJelly, MagicWandSparklesIconRegular as MagicWandSparklesIconRegularJelly } from "../static/jelly/m.js";
import { MagicWandSparklesIconSolid as MagicWandSparklesIconSolidMosaic } from "../static/mosaic/m.js";
import { MagicWandSparklesIconDuoSolid as MagicWandSparklesIconDuoSolidNotdog, MagicWandSparklesIconSolid as MagicWandSparklesIconSolidNotdog } from "../static/notdog/m.js";
import { MagicWandSparklesIconRegular as MagicWandSparklesIconRegularPixel } from "../static/pixel/m.js";
import { MagicWandSparklesIconLight as MagicWandSparklesIconLightSharp, MagicWandSparklesIconRegular as MagicWandSparklesIconRegularSharp, MagicWandSparklesIconSolid as MagicWandSparklesIconSolidSharp, MagicWandSparklesIconThin as MagicWandSparklesIconThinSharp } from "../static/sharp/m.js";
import { MagicWandSparklesIconLight as MagicWandSparklesIconLightSharpDuotone, MagicWandSparklesIconRegular as MagicWandSparklesIconRegularSharpDuotone, MagicWandSparklesIconSolid as MagicWandSparklesIconSolidSharpDuotone, MagicWandSparklesIconThin as MagicWandSparklesIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MagicWandSparklesIconDuoRegular as MagicWandSparklesIconDuoRegularSlab, MagicWandSparklesIconPressDuoRegular as MagicWandSparklesIconPressDuoRegularSlab, MagicWandSparklesIconPressRegular as MagicWandSparklesIconPressRegularSlab, MagicWandSparklesIconRegular as MagicWandSparklesIconRegularSlab } from "../static/slab/m.js";
import { MagicWandSparklesIconLight as MagicWandSparklesIconLightThumbprint } from "../static/thumbprint/m.js";
import { MagicWandSparklesIconDuoSemibold as MagicWandSparklesIconDuoSemiboldUtility, MagicWandSparklesIconFillSemibold as MagicWandSparklesIconFillSemiboldUtility, MagicWandSparklesIconSemibold as MagicWandSparklesIconSemiboldUtility } from "../static/utility/m.js";
import { MagicWandSparklesIconSolid as MagicWandSparklesIconSolidVellum } from "../static/vellum/m.js";
import { MagicWandSparklesIconSemibold as MagicWandSparklesIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": MagicWandSparklesIconRegularChisel,
  },
  "classic": {
    "light": MagicWandSparklesIconLightClassic,
    "regular": MagicWandSparklesIconRegularClassic,
    "solid": MagicWandSparklesIconSolidClassic,
    "thin": MagicWandSparklesIconThinClassic,
  },
  "duotone": {
    "default": MagicWandSparklesIconDefaultDuotone,
    "light": MagicWandSparklesIconLightDuotone,
    "regular": MagicWandSparklesIconRegularDuotone,
    "thin": MagicWandSparklesIconThinDuotone,
  },
  "etch": {
    "solid": MagicWandSparklesIconSolidEtch,
  },
  "graphite": {
    "thin": MagicWandSparklesIconThinGraphite,
  },
  "jelly": {
    "duo-regular": MagicWandSparklesIconDuoRegularJelly,
    "fill-regular": MagicWandSparklesIconFillRegularJelly,
    "regular": MagicWandSparklesIconRegularJelly,
  },
  "mosaic": {
    "solid": MagicWandSparklesIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": MagicWandSparklesIconDuoSolidNotdog,
    "solid": MagicWandSparklesIconSolidNotdog,
  },
  "pixel": {
    "regular": MagicWandSparklesIconRegularPixel,
  },
  "sharp": {
    "light": MagicWandSparklesIconLightSharp,
    "regular": MagicWandSparklesIconRegularSharp,
    "solid": MagicWandSparklesIconSolidSharp,
    "thin": MagicWandSparklesIconThinSharp,
  },
  "sharp-duotone": {
    "light": MagicWandSparklesIconLightSharpDuotone,
    "regular": MagicWandSparklesIconRegularSharpDuotone,
    "solid": MagicWandSparklesIconSolidSharpDuotone,
    "thin": MagicWandSparklesIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": MagicWandSparklesIconDuoRegularSlab,
    "press-duo-regular": MagicWandSparklesIconPressDuoRegularSlab,
    "press-regular": MagicWandSparklesIconPressRegularSlab,
    "regular": MagicWandSparklesIconRegularSlab,
  },
  "thumbprint": {
    "light": MagicWandSparklesIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": MagicWandSparklesIconDuoSemiboldUtility,
    "fill-semibold": MagicWandSparklesIconFillSemiboldUtility,
    "semibold": MagicWandSparklesIconSemiboldUtility,
  },
  "vellum": {
    "solid": MagicWandSparklesIconSolidVellum,
  },
  "whiteboard": {
    "semibold": MagicWandSparklesIconSemiboldWhiteboard,
  },
};

export const MagicWandSparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
