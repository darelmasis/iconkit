import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CutIconRegular as CutIconRegularChisel } from "../static/chisel/c.js";
import { CutIconLight as CutIconLightClassic, CutIconRegular as CutIconRegularClassic, CutIconSolid as CutIconSolidClassic, CutIconThin as CutIconThinClassic } from "../static/classic/c.js";
import { CutIconDefault as CutIconDefaultDuotone, CutIconLight as CutIconLightDuotone, CutIconRegular as CutIconRegularDuotone, CutIconThin as CutIconThinDuotone } from "../static/duotone/c.js";
import { CutIconSolid as CutIconSolidEtch } from "../static/etch/c.js";
import { CutIconThin as CutIconThinGraphite } from "../static/graphite/c.js";
import { CutIconDuoRegular as CutIconDuoRegularJelly, CutIconFillRegular as CutIconFillRegularJelly, CutIconRegular as CutIconRegularJelly } from "../static/jelly/c.js";
import { CutIconSolid as CutIconSolidMosaic } from "../static/mosaic/c.js";
import { CutIconDuoSolid as CutIconDuoSolidNotdog, CutIconSolid as CutIconSolidNotdog } from "../static/notdog/c.js";
import { CutIconRegular as CutIconRegularPixel } from "../static/pixel/c.js";
import { CutIconLight as CutIconLightSharp, CutIconRegular as CutIconRegularSharp, CutIconSolid as CutIconSolidSharp, CutIconThin as CutIconThinSharp } from "../static/sharp/c.js";
import { CutIconLight as CutIconLightSharpDuotone, CutIconRegular as CutIconRegularSharpDuotone, CutIconSolid as CutIconSolidSharpDuotone, CutIconThin as CutIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CutIconDuoRegular as CutIconDuoRegularSlab, CutIconPressDuoRegular as CutIconPressDuoRegularSlab, CutIconPressRegular as CutIconPressRegularSlab, CutIconRegular as CutIconRegularSlab } from "../static/slab/c.js";
import { CutIconLight as CutIconLightThumbprint } from "../static/thumbprint/c.js";
import { CutIconDuoSemibold as CutIconDuoSemiboldUtility, CutIconFillSemibold as CutIconFillSemiboldUtility, CutIconSemibold as CutIconSemiboldUtility } from "../static/utility/c.js";
import { CutIconSolid as CutIconSolidVellum } from "../static/vellum/c.js";
import { CutIconSemibold as CutIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CutIconRegularChisel,
  },
  "classic": {
    "light": CutIconLightClassic,
    "regular": CutIconRegularClassic,
    "solid": CutIconSolidClassic,
    "thin": CutIconThinClassic,
  },
  "duotone": {
    "default": CutIconDefaultDuotone,
    "light": CutIconLightDuotone,
    "regular": CutIconRegularDuotone,
    "thin": CutIconThinDuotone,
  },
  "etch": {
    "solid": CutIconSolidEtch,
  },
  "graphite": {
    "thin": CutIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CutIconDuoRegularJelly,
    "fill-regular": CutIconFillRegularJelly,
    "regular": CutIconRegularJelly,
  },
  "mosaic": {
    "solid": CutIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CutIconDuoSolidNotdog,
    "solid": CutIconSolidNotdog,
  },
  "pixel": {
    "regular": CutIconRegularPixel,
  },
  "sharp": {
    "light": CutIconLightSharp,
    "regular": CutIconRegularSharp,
    "solid": CutIconSolidSharp,
    "thin": CutIconThinSharp,
  },
  "sharp-duotone": {
    "light": CutIconLightSharpDuotone,
    "regular": CutIconRegularSharpDuotone,
    "solid": CutIconSolidSharpDuotone,
    "thin": CutIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CutIconDuoRegularSlab,
    "press-duo-regular": CutIconPressDuoRegularSlab,
    "press-regular": CutIconPressRegularSlab,
    "regular": CutIconRegularSlab,
  },
  "thumbprint": {
    "light": CutIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CutIconDuoSemiboldUtility,
    "fill-semibold": CutIconFillSemiboldUtility,
    "semibold": CutIconSemiboldUtility,
  },
  "vellum": {
    "solid": CutIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CutIconSemiboldWhiteboard,
  },
};

export const CutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
