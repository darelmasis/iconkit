import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilesIconRegular as FilesIconRegularChisel } from "../static/chisel/f.js";
import { FilesIconLight as FilesIconLightClassic, FilesIconRegular as FilesIconRegularClassic, FilesIconSolid as FilesIconSolidClassic, FilesIconThin as FilesIconThinClassic } from "../static/classic/f.js";
import { FilesIconDefault as FilesIconDefaultDuotone, FilesIconLight as FilesIconLightDuotone, FilesIconRegular as FilesIconRegularDuotone, FilesIconThin as FilesIconThinDuotone } from "../static/duotone/f.js";
import { FilesIconSolid as FilesIconSolidEtch } from "../static/etch/f.js";
import { FilesIconThin as FilesIconThinGraphite } from "../static/graphite/f.js";
import { FilesIconDuoRegular as FilesIconDuoRegularJelly, FilesIconFillRegular as FilesIconFillRegularJelly, FilesIconRegular as FilesIconRegularJelly } from "../static/jelly/f.js";
import { FilesIconSolid as FilesIconSolidMosaic } from "../static/mosaic/f.js";
import { FilesIconDuoSolid as FilesIconDuoSolidNotdog, FilesIconSolid as FilesIconSolidNotdog } from "../static/notdog/f.js";
import { FilesIconRegular as FilesIconRegularPixel } from "../static/pixel/f.js";
import { FilesIconLight as FilesIconLightSharp, FilesIconRegular as FilesIconRegularSharp, FilesIconSolid as FilesIconSolidSharp, FilesIconThin as FilesIconThinSharp } from "../static/sharp/f.js";
import { FilesIconLight as FilesIconLightSharpDuotone, FilesIconRegular as FilesIconRegularSharpDuotone, FilesIconSolid as FilesIconSolidSharpDuotone, FilesIconThin as FilesIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FilesIconDuoRegular as FilesIconDuoRegularSlab, FilesIconPressDuoRegular as FilesIconPressDuoRegularSlab, FilesIconPressRegular as FilesIconPressRegularSlab, FilesIconRegular as FilesIconRegularSlab } from "../static/slab/f.js";
import { FilesIconLight as FilesIconLightThumbprint } from "../static/thumbprint/f.js";
import { FilesIconDuoSemibold as FilesIconDuoSemiboldUtility, FilesIconFillSemibold as FilesIconFillSemiboldUtility, FilesIconSemibold as FilesIconSemiboldUtility } from "../static/utility/f.js";
import { FilesIconSolid as FilesIconSolidVellum } from "../static/vellum/f.js";
import { FilesIconSemibold as FilesIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": FilesIconRegularChisel,
  },
  "classic": {
    "light": FilesIconLightClassic,
    "regular": FilesIconRegularClassic,
    "solid": FilesIconSolidClassic,
    "thin": FilesIconThinClassic,
  },
  "duotone": {
    "default": FilesIconDefaultDuotone,
    "light": FilesIconLightDuotone,
    "regular": FilesIconRegularDuotone,
    "thin": FilesIconThinDuotone,
  },
  "etch": {
    "solid": FilesIconSolidEtch,
  },
  "graphite": {
    "thin": FilesIconThinGraphite,
  },
  "jelly": {
    "duo-regular": FilesIconDuoRegularJelly,
    "fill-regular": FilesIconFillRegularJelly,
    "regular": FilesIconRegularJelly,
  },
  "mosaic": {
    "solid": FilesIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": FilesIconDuoSolidNotdog,
    "solid": FilesIconSolidNotdog,
  },
  "pixel": {
    "regular": FilesIconRegularPixel,
  },
  "sharp": {
    "light": FilesIconLightSharp,
    "regular": FilesIconRegularSharp,
    "solid": FilesIconSolidSharp,
    "thin": FilesIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilesIconLightSharpDuotone,
    "regular": FilesIconRegularSharpDuotone,
    "solid": FilesIconSolidSharpDuotone,
    "thin": FilesIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": FilesIconDuoRegularSlab,
    "press-duo-regular": FilesIconPressDuoRegularSlab,
    "press-regular": FilesIconPressRegularSlab,
    "regular": FilesIconRegularSlab,
  },
  "thumbprint": {
    "light": FilesIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": FilesIconDuoSemiboldUtility,
    "fill-semibold": FilesIconFillSemiboldUtility,
    "semibold": FilesIconSemiboldUtility,
  },
  "vellum": {
    "solid": FilesIconSolidVellum,
  },
  "whiteboard": {
    "semibold": FilesIconSemiboldWhiteboard,
  },
};

export const FilesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
