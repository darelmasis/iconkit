import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileIconRegular as FileIconRegularChisel } from "../static/chisel/f.js";
import { FileIconLight as FileIconLightClassic, FileIconRegular as FileIconRegularClassic, FileIconSolid as FileIconSolidClassic, FileIconThin as FileIconThinClassic } from "../static/classic/f.js";
import { FileIconDefault as FileIconDefaultDuotone, FileIconLight as FileIconLightDuotone, FileIconRegular as FileIconRegularDuotone, FileIconThin as FileIconThinDuotone } from "../static/duotone/f.js";
import { FileIconSolid as FileIconSolidEtch } from "../static/etch/f.js";
import { FileIconThin as FileIconThinGraphite } from "../static/graphite/f.js";
import { FileIconDuoRegular as FileIconDuoRegularJelly, FileIconFillRegular as FileIconFillRegularJelly, FileIconRegular as FileIconRegularJelly } from "../static/jelly/f.js";
import { FileIconSolid as FileIconSolidMosaic } from "../static/mosaic/f.js";
import { FileIconDuoSolid as FileIconDuoSolidNotdog, FileIconSolid as FileIconSolidNotdog } from "../static/notdog/f.js";
import { FileIconRegular as FileIconRegularPixel } from "../static/pixel/f.js";
import { FileIconLight as FileIconLightSharp, FileIconRegular as FileIconRegularSharp, FileIconSolid as FileIconSolidSharp, FileIconThin as FileIconThinSharp } from "../static/sharp/f.js";
import { FileIconLight as FileIconLightSharpDuotone, FileIconRegular as FileIconRegularSharpDuotone, FileIconSolid as FileIconSolidSharpDuotone, FileIconThin as FileIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FileIconDuoRegular as FileIconDuoRegularSlab, FileIconPressDuoRegular as FileIconPressDuoRegularSlab, FileIconPressRegular as FileIconPressRegularSlab, FileIconRegular as FileIconRegularSlab } from "../static/slab/f.js";
import { FileIconLight as FileIconLightThumbprint } from "../static/thumbprint/f.js";
import { FileIconDuoSemibold as FileIconDuoSemiboldUtility, FileIconFillSemibold as FileIconFillSemiboldUtility, FileIconSemibold as FileIconSemiboldUtility } from "../static/utility/f.js";
import { FileIconSolid as FileIconSolidVellum } from "../static/vellum/f.js";
import { FileIconSemibold as FileIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": FileIconRegularChisel,
  },
  "classic": {
    "light": FileIconLightClassic,
    "regular": FileIconRegularClassic,
    "solid": FileIconSolidClassic,
    "thin": FileIconThinClassic,
  },
  "duotone": {
    "default": FileIconDefaultDuotone,
    "light": FileIconLightDuotone,
    "regular": FileIconRegularDuotone,
    "thin": FileIconThinDuotone,
  },
  "etch": {
    "solid": FileIconSolidEtch,
  },
  "graphite": {
    "thin": FileIconThinGraphite,
  },
  "jelly": {
    "duo-regular": FileIconDuoRegularJelly,
    "fill-regular": FileIconFillRegularJelly,
    "regular": FileIconRegularJelly,
  },
  "mosaic": {
    "solid": FileIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": FileIconDuoSolidNotdog,
    "solid": FileIconSolidNotdog,
  },
  "pixel": {
    "regular": FileIconRegularPixel,
  },
  "sharp": {
    "light": FileIconLightSharp,
    "regular": FileIconRegularSharp,
    "solid": FileIconSolidSharp,
    "thin": FileIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileIconLightSharpDuotone,
    "regular": FileIconRegularSharpDuotone,
    "solid": FileIconSolidSharpDuotone,
    "thin": FileIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": FileIconDuoRegularSlab,
    "press-duo-regular": FileIconPressDuoRegularSlab,
    "press-regular": FileIconPressRegularSlab,
    "regular": FileIconRegularSlab,
  },
  "thumbprint": {
    "light": FileIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": FileIconDuoSemiboldUtility,
    "fill-semibold": FileIconFillSemiboldUtility,
    "semibold": FileIconSemiboldUtility,
  },
  "vellum": {
    "solid": FileIconSolidVellum,
  },
  "whiteboard": {
    "semibold": FileIconSemiboldWhiteboard,
  },
};

export const FileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
