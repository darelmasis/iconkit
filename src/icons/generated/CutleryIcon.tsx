import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CutleryIconRegular as CutleryIconRegularChisel } from "../static/chisel/c.js";
import { CutleryIconLight as CutleryIconLightClassic, CutleryIconRegular as CutleryIconRegularClassic, CutleryIconSolid as CutleryIconSolidClassic, CutleryIconThin as CutleryIconThinClassic } from "../static/classic/c.js";
import { CutleryIconDefault as CutleryIconDefaultDuotone, CutleryIconLight as CutleryIconLightDuotone, CutleryIconRegular as CutleryIconRegularDuotone, CutleryIconThin as CutleryIconThinDuotone } from "../static/duotone/c.js";
import { CutleryIconSolid as CutleryIconSolidEtch } from "../static/etch/c.js";
import { CutleryIconThin as CutleryIconThinGraphite } from "../static/graphite/c.js";
import { CutleryIconDuoRegular as CutleryIconDuoRegularJelly, CutleryIconFillRegular as CutleryIconFillRegularJelly, CutleryIconRegular as CutleryIconRegularJelly } from "../static/jelly/c.js";
import { CutleryIconSolid as CutleryIconSolidMosaic } from "../static/mosaic/c.js";
import { CutleryIconDuoSolid as CutleryIconDuoSolidNotdog, CutleryIconSolid as CutleryIconSolidNotdog } from "../static/notdog/c.js";
import { CutleryIconRegular as CutleryIconRegularPixel } from "../static/pixel/c.js";
import { CutleryIconLight as CutleryIconLightSharp, CutleryIconRegular as CutleryIconRegularSharp, CutleryIconSolid as CutleryIconSolidSharp, CutleryIconThin as CutleryIconThinSharp } from "../static/sharp/c.js";
import { CutleryIconLight as CutleryIconLightSharpDuotone, CutleryIconRegular as CutleryIconRegularSharpDuotone, CutleryIconSolid as CutleryIconSolidSharpDuotone, CutleryIconThin as CutleryIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CutleryIconDuoRegular as CutleryIconDuoRegularSlab, CutleryIconPressDuoRegular as CutleryIconPressDuoRegularSlab, CutleryIconPressRegular as CutleryIconPressRegularSlab, CutleryIconRegular as CutleryIconRegularSlab } from "../static/slab/c.js";
import { CutleryIconLight as CutleryIconLightThumbprint } from "../static/thumbprint/c.js";
import { CutleryIconDuoSemibold as CutleryIconDuoSemiboldUtility, CutleryIconFillSemibold as CutleryIconFillSemiboldUtility, CutleryIconSemibold as CutleryIconSemiboldUtility } from "../static/utility/c.js";
import { CutleryIconSolid as CutleryIconSolidVellum } from "../static/vellum/c.js";
import { CutleryIconSemibold as CutleryIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CutleryIconRegularChisel,
  },
  "classic": {
    "light": CutleryIconLightClassic,
    "regular": CutleryIconRegularClassic,
    "solid": CutleryIconSolidClassic,
    "thin": CutleryIconThinClassic,
  },
  "duotone": {
    "default": CutleryIconDefaultDuotone,
    "light": CutleryIconLightDuotone,
    "regular": CutleryIconRegularDuotone,
    "thin": CutleryIconThinDuotone,
  },
  "etch": {
    "solid": CutleryIconSolidEtch,
  },
  "graphite": {
    "thin": CutleryIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CutleryIconDuoRegularJelly,
    "fill-regular": CutleryIconFillRegularJelly,
    "regular": CutleryIconRegularJelly,
  },
  "mosaic": {
    "solid": CutleryIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CutleryIconDuoSolidNotdog,
    "solid": CutleryIconSolidNotdog,
  },
  "pixel": {
    "regular": CutleryIconRegularPixel,
  },
  "sharp": {
    "light": CutleryIconLightSharp,
    "regular": CutleryIconRegularSharp,
    "solid": CutleryIconSolidSharp,
    "thin": CutleryIconThinSharp,
  },
  "sharp-duotone": {
    "light": CutleryIconLightSharpDuotone,
    "regular": CutleryIconRegularSharpDuotone,
    "solid": CutleryIconSolidSharpDuotone,
    "thin": CutleryIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CutleryIconDuoRegularSlab,
    "press-duo-regular": CutleryIconPressDuoRegularSlab,
    "press-regular": CutleryIconPressRegularSlab,
    "regular": CutleryIconRegularSlab,
  },
  "thumbprint": {
    "light": CutleryIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CutleryIconDuoSemiboldUtility,
    "fill-semibold": CutleryIconFillSemiboldUtility,
    "semibold": CutleryIconSemiboldUtility,
  },
  "vellum": {
    "solid": CutleryIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CutleryIconSemiboldWhiteboard,
  },
};

export const CutleryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
