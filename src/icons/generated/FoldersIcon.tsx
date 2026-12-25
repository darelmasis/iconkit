import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FoldersIconRegular as FoldersIconRegularChisel } from "../static/chisel/f.js";
import { FoldersIconLight as FoldersIconLightClassic, FoldersIconRegular as FoldersIconRegularClassic, FoldersIconSolid as FoldersIconSolidClassic, FoldersIconThin as FoldersIconThinClassic } from "../static/classic/f.js";
import { FoldersIconDefault as FoldersIconDefaultDuotone, FoldersIconLight as FoldersIconLightDuotone, FoldersIconRegular as FoldersIconRegularDuotone, FoldersIconThin as FoldersIconThinDuotone } from "../static/duotone/f.js";
import { FoldersIconSolid as FoldersIconSolidEtch } from "../static/etch/f.js";
import { FoldersIconThin as FoldersIconThinGraphite } from "../static/graphite/f.js";
import { FoldersIconDuoRegular as FoldersIconDuoRegularJelly, FoldersIconFillRegular as FoldersIconFillRegularJelly, FoldersIconRegular as FoldersIconRegularJelly } from "../static/jelly/f.js";
import { FoldersIconSolid as FoldersIconSolidMosaic } from "../static/mosaic/f.js";
import { FoldersIconDuoSolid as FoldersIconDuoSolidNotdog, FoldersIconSolid as FoldersIconSolidNotdog } from "../static/notdog/f.js";
import { FoldersIconRegular as FoldersIconRegularPixel } from "../static/pixel/f.js";
import { FoldersIconLight as FoldersIconLightSharp, FoldersIconRegular as FoldersIconRegularSharp, FoldersIconSolid as FoldersIconSolidSharp, FoldersIconThin as FoldersIconThinSharp } from "../static/sharp/f.js";
import { FoldersIconLight as FoldersIconLightSharpDuotone, FoldersIconRegular as FoldersIconRegularSharpDuotone, FoldersIconSolid as FoldersIconSolidSharpDuotone, FoldersIconThin as FoldersIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FoldersIconDuoRegular as FoldersIconDuoRegularSlab, FoldersIconPressDuoRegular as FoldersIconPressDuoRegularSlab, FoldersIconPressRegular as FoldersIconPressRegularSlab, FoldersIconRegular as FoldersIconRegularSlab } from "../static/slab/f.js";
import { FoldersIconLight as FoldersIconLightThumbprint } from "../static/thumbprint/f.js";
import { FoldersIconDuoSemibold as FoldersIconDuoSemiboldUtility, FoldersIconFillSemibold as FoldersIconFillSemiboldUtility, FoldersIconSemibold as FoldersIconSemiboldUtility } from "../static/utility/f.js";
import { FoldersIconSolid as FoldersIconSolidVellum } from "../static/vellum/f.js";
import { FoldersIconSemibold as FoldersIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": FoldersIconRegularChisel,
  },
  "classic": {
    "light": FoldersIconLightClassic,
    "regular": FoldersIconRegularClassic,
    "solid": FoldersIconSolidClassic,
    "thin": FoldersIconThinClassic,
  },
  "duotone": {
    "default": FoldersIconDefaultDuotone,
    "light": FoldersIconLightDuotone,
    "regular": FoldersIconRegularDuotone,
    "thin": FoldersIconThinDuotone,
  },
  "etch": {
    "solid": FoldersIconSolidEtch,
  },
  "graphite": {
    "thin": FoldersIconThinGraphite,
  },
  "jelly": {
    "duo-regular": FoldersIconDuoRegularJelly,
    "fill-regular": FoldersIconFillRegularJelly,
    "regular": FoldersIconRegularJelly,
  },
  "mosaic": {
    "solid": FoldersIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": FoldersIconDuoSolidNotdog,
    "solid": FoldersIconSolidNotdog,
  },
  "pixel": {
    "regular": FoldersIconRegularPixel,
  },
  "sharp": {
    "light": FoldersIconLightSharp,
    "regular": FoldersIconRegularSharp,
    "solid": FoldersIconSolidSharp,
    "thin": FoldersIconThinSharp,
  },
  "sharp-duotone": {
    "light": FoldersIconLightSharpDuotone,
    "regular": FoldersIconRegularSharpDuotone,
    "solid": FoldersIconSolidSharpDuotone,
    "thin": FoldersIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": FoldersIconDuoRegularSlab,
    "press-duo-regular": FoldersIconPressDuoRegularSlab,
    "press-regular": FoldersIconPressRegularSlab,
    "regular": FoldersIconRegularSlab,
  },
  "thumbprint": {
    "light": FoldersIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": FoldersIconDuoSemiboldUtility,
    "fill-semibold": FoldersIconFillSemiboldUtility,
    "semibold": FoldersIconSemiboldUtility,
  },
  "vellum": {
    "solid": FoldersIconSolidVellum,
  },
  "whiteboard": {
    "semibold": FoldersIconSemiboldWhiteboard,
  },
};

export const FoldersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
