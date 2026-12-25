import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArchiveIconRegular as ArchiveIconRegularChisel } from "../static/chisel/a.js";
import { ArchiveIconLight as ArchiveIconLightClassic, ArchiveIconRegular as ArchiveIconRegularClassic, ArchiveIconSolid as ArchiveIconSolidClassic, ArchiveIconThin as ArchiveIconThinClassic } from "../static/classic/a.js";
import { ArchiveIconDefault as ArchiveIconDefaultDuotone, ArchiveIconLight as ArchiveIconLightDuotone, ArchiveIconRegular as ArchiveIconRegularDuotone, ArchiveIconThin as ArchiveIconThinDuotone } from "../static/duotone/a.js";
import { ArchiveIconSolid as ArchiveIconSolidEtch } from "../static/etch/a.js";
import { ArchiveIconThin as ArchiveIconThinGraphite } from "../static/graphite/a.js";
import { ArchiveIconDuoRegular as ArchiveIconDuoRegularJelly, ArchiveIconFillRegular as ArchiveIconFillRegularJelly, ArchiveIconRegular as ArchiveIconRegularJelly } from "../static/jelly/a.js";
import { ArchiveIconSolid as ArchiveIconSolidMosaic } from "../static/mosaic/a.js";
import { ArchiveIconDuoSolid as ArchiveIconDuoSolidNotdog, ArchiveIconSolid as ArchiveIconSolidNotdog } from "../static/notdog/a.js";
import { ArchiveIconRegular as ArchiveIconRegularPixel } from "../static/pixel/a.js";
import { ArchiveIconLight as ArchiveIconLightSharp, ArchiveIconRegular as ArchiveIconRegularSharp, ArchiveIconSolid as ArchiveIconSolidSharp, ArchiveIconThin as ArchiveIconThinSharp } from "../static/sharp/a.js";
import { ArchiveIconLight as ArchiveIconLightSharpDuotone, ArchiveIconRegular as ArchiveIconRegularSharpDuotone, ArchiveIconSolid as ArchiveIconSolidSharpDuotone, ArchiveIconThin as ArchiveIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArchiveIconDuoRegular as ArchiveIconDuoRegularSlab, ArchiveIconPressDuoRegular as ArchiveIconPressDuoRegularSlab, ArchiveIconPressRegular as ArchiveIconPressRegularSlab, ArchiveIconRegular as ArchiveIconRegularSlab } from "../static/slab/a.js";
import { ArchiveIconLight as ArchiveIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArchiveIconDuoSemibold as ArchiveIconDuoSemiboldUtility, ArchiveIconFillSemibold as ArchiveIconFillSemiboldUtility, ArchiveIconSemibold as ArchiveIconSemiboldUtility } from "../static/utility/a.js";
import { ArchiveIconSolid as ArchiveIconSolidVellum } from "../static/vellum/a.js";
import { ArchiveIconSemibold as ArchiveIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArchiveIconRegularChisel,
  },
  "classic": {
    "light": ArchiveIconLightClassic,
    "regular": ArchiveIconRegularClassic,
    "solid": ArchiveIconSolidClassic,
    "thin": ArchiveIconThinClassic,
  },
  "duotone": {
    "default": ArchiveIconDefaultDuotone,
    "light": ArchiveIconLightDuotone,
    "regular": ArchiveIconRegularDuotone,
    "thin": ArchiveIconThinDuotone,
  },
  "etch": {
    "solid": ArchiveIconSolidEtch,
  },
  "graphite": {
    "thin": ArchiveIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArchiveIconDuoRegularJelly,
    "fill-regular": ArchiveIconFillRegularJelly,
    "regular": ArchiveIconRegularJelly,
  },
  "mosaic": {
    "solid": ArchiveIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArchiveIconDuoSolidNotdog,
    "solid": ArchiveIconSolidNotdog,
  },
  "pixel": {
    "regular": ArchiveIconRegularPixel,
  },
  "sharp": {
    "light": ArchiveIconLightSharp,
    "regular": ArchiveIconRegularSharp,
    "solid": ArchiveIconSolidSharp,
    "thin": ArchiveIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArchiveIconLightSharpDuotone,
    "regular": ArchiveIconRegularSharpDuotone,
    "solid": ArchiveIconSolidSharpDuotone,
    "thin": ArchiveIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArchiveIconDuoRegularSlab,
    "press-duo-regular": ArchiveIconPressDuoRegularSlab,
    "press-regular": ArchiveIconPressRegularSlab,
    "regular": ArchiveIconRegularSlab,
  },
  "thumbprint": {
    "light": ArchiveIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArchiveIconDuoSemiboldUtility,
    "fill-semibold": ArchiveIconFillSemiboldUtility,
    "semibold": ArchiveIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArchiveIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArchiveIconSemiboldWhiteboard,
  },
};

export const ArchiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
