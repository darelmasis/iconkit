import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderIconRegular as FolderIconRegularChisel } from "../static/chisel/f.js";
import { FolderIconLight as FolderIconLightClassic, FolderIconRegular as FolderIconRegularClassic, FolderIconSolid as FolderIconSolidClassic, FolderIconThin as FolderIconThinClassic } from "../static/classic/f.js";
import { FolderIconLight as FolderIconLightDuotone, FolderIconRegular as FolderIconRegularDuotone, FolderIconThin as FolderIconThinDuotone } from "../static/duotone/f.js";
import { FolderIconSolid as FolderIconSolidEtch } from "../static/etch/f.js";
import { FolderIconThin as FolderIconThinGraphite } from "../static/graphite/f.js";
import { FolderIconDuoRegular as FolderIconDuoRegularJelly, FolderIconFillRegular as FolderIconFillRegularJelly, FolderIconRegular as FolderIconRegularJelly } from "../static/jelly/f.js";
import { FolderIconSolid as FolderIconSolidMosaic } from "../static/mosaic/f.js";
import { FolderIconDuoSolid as FolderIconDuoSolidNotdog, FolderIconSolid as FolderIconSolidNotdog } from "../static/notdog/f.js";
import { FolderIconRegular as FolderIconRegularPixel } from "../static/pixel/f.js";
import { FolderIconLight as FolderIconLightSharp, FolderIconRegular as FolderIconRegularSharp, FolderIconSolid as FolderIconSolidSharp, FolderIconThin as FolderIconThinSharp } from "../static/sharp/f.js";
import { FolderIconLight as FolderIconLightSharpDuotone, FolderIconRegular as FolderIconRegularSharpDuotone, FolderIconThin as FolderIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FolderIconDuoRegular as FolderIconDuoRegularSlab, FolderIconPressDuoRegular as FolderIconPressDuoRegularSlab, FolderIconPressRegular as FolderIconPressRegularSlab, FolderIconRegular as FolderIconRegularSlab } from "../static/slab/f.js";
import { FolderIconLight as FolderIconLightThumbprint } from "../static/thumbprint/f.js";
import { FolderIconDuoSemibold as FolderIconDuoSemiboldUtility, FolderIconFillSemibold as FolderIconFillSemiboldUtility, FolderIconSemibold as FolderIconSemiboldUtility } from "../static/utility/f.js";
import { FolderIconSolid as FolderIconSolidVellum } from "../static/vellum/f.js";
import { FolderIconSemibold as FolderIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": FolderIconRegularChisel,
  },
  "classic": {
    "light": FolderIconLightClassic,
    "regular": FolderIconRegularClassic,
    "solid": FolderIconSolidClassic,
    "thin": FolderIconThinClassic,
  },
  "duotone": {
    "light": FolderIconLightDuotone,
    "regular": FolderIconRegularDuotone,
    "thin": FolderIconThinDuotone,
  },
  "etch": {
    "solid": FolderIconSolidEtch,
  },
  "graphite": {
    "thin": FolderIconThinGraphite,
  },
  "jelly": {
    "duo-regular": FolderIconDuoRegularJelly,
    "fill-regular": FolderIconFillRegularJelly,
    "regular": FolderIconRegularJelly,
  },
  "mosaic": {
    "solid": FolderIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": FolderIconDuoSolidNotdog,
    "solid": FolderIconSolidNotdog,
  },
  "pixel": {
    "regular": FolderIconRegularPixel,
  },
  "sharp": {
    "light": FolderIconLightSharp,
    "regular": FolderIconRegularSharp,
    "solid": FolderIconSolidSharp,
    "thin": FolderIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderIconLightSharpDuotone,
    "regular": FolderIconRegularSharpDuotone,
    "thin": FolderIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": FolderIconDuoRegularSlab,
    "press-duo-regular": FolderIconPressDuoRegularSlab,
    "press-regular": FolderIconPressRegularSlab,
    "regular": FolderIconRegularSlab,
  },
  "thumbprint": {
    "light": FolderIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": FolderIconDuoSemiboldUtility,
    "fill-semibold": FolderIconFillSemiboldUtility,
    "semibold": FolderIconSemiboldUtility,
  },
  "vellum": {
    "solid": FolderIconSolidVellum,
  },
  "whiteboard": {
    "semibold": FolderIconSemiboldWhiteboard,
  },
};

export const FolderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
