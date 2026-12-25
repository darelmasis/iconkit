import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MusicIconRegular as MusicIconRegularChisel } from "../static/chisel/m.js";
import { MusicIconLight as MusicIconLightClassic, MusicIconRegular as MusicIconRegularClassic, MusicIconSolid as MusicIconSolidClassic, MusicIconThin as MusicIconThinClassic } from "../static/classic/m.js";
import { MusicIconDefault as MusicIconDefaultDuotone, MusicIconLight as MusicIconLightDuotone, MusicIconRegular as MusicIconRegularDuotone, MusicIconThin as MusicIconThinDuotone } from "../static/duotone/m.js";
import { MusicIconSolid as MusicIconSolidEtch } from "../static/etch/m.js";
import { MusicIconThin as MusicIconThinGraphite } from "../static/graphite/m.js";
import { MusicIconDuoRegular as MusicIconDuoRegularJelly, MusicIconFillRegular as MusicIconFillRegularJelly, MusicIconRegular as MusicIconRegularJelly } from "../static/jelly/m.js";
import { MusicIconSolid as MusicIconSolidMosaic } from "../static/mosaic/m.js";
import { MusicIconDuoSolid as MusicIconDuoSolidNotdog, MusicIconSolid as MusicIconSolidNotdog } from "../static/notdog/m.js";
import { MusicIconRegular as MusicIconRegularPixel } from "../static/pixel/m.js";
import { MusicIconLight as MusicIconLightSharp, MusicIconRegular as MusicIconRegularSharp, MusicIconSolid as MusicIconSolidSharp, MusicIconThin as MusicIconThinSharp } from "../static/sharp/m.js";
import { MusicIconLight as MusicIconLightSharpDuotone, MusicIconRegular as MusicIconRegularSharpDuotone, MusicIconSolid as MusicIconSolidSharpDuotone, MusicIconThin as MusicIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MusicIconDuoRegular as MusicIconDuoRegularSlab, MusicIconPressDuoRegular as MusicIconPressDuoRegularSlab, MusicIconPressRegular as MusicIconPressRegularSlab, MusicIconRegular as MusicIconRegularSlab } from "../static/slab/m.js";
import { MusicIconLight as MusicIconLightThumbprint } from "../static/thumbprint/m.js";
import { MusicIconDuoSemibold as MusicIconDuoSemiboldUtility, MusicIconFillSemibold as MusicIconFillSemiboldUtility, MusicIconSemibold as MusicIconSemiboldUtility } from "../static/utility/m.js";
import { MusicIconSolid as MusicIconSolidVellum } from "../static/vellum/m.js";
import { MusicIconSemibold as MusicIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": MusicIconRegularChisel,
  },
  "classic": {
    "light": MusicIconLightClassic,
    "regular": MusicIconRegularClassic,
    "solid": MusicIconSolidClassic,
    "thin": MusicIconThinClassic,
  },
  "duotone": {
    "default": MusicIconDefaultDuotone,
    "light": MusicIconLightDuotone,
    "regular": MusicIconRegularDuotone,
    "thin": MusicIconThinDuotone,
  },
  "etch": {
    "solid": MusicIconSolidEtch,
  },
  "graphite": {
    "thin": MusicIconThinGraphite,
  },
  "jelly": {
    "duo-regular": MusicIconDuoRegularJelly,
    "fill-regular": MusicIconFillRegularJelly,
    "regular": MusicIconRegularJelly,
  },
  "mosaic": {
    "solid": MusicIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": MusicIconDuoSolidNotdog,
    "solid": MusicIconSolidNotdog,
  },
  "pixel": {
    "regular": MusicIconRegularPixel,
  },
  "sharp": {
    "light": MusicIconLightSharp,
    "regular": MusicIconRegularSharp,
    "solid": MusicIconSolidSharp,
    "thin": MusicIconThinSharp,
  },
  "sharp-duotone": {
    "light": MusicIconLightSharpDuotone,
    "regular": MusicIconRegularSharpDuotone,
    "solid": MusicIconSolidSharpDuotone,
    "thin": MusicIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": MusicIconDuoRegularSlab,
    "press-duo-regular": MusicIconPressDuoRegularSlab,
    "press-regular": MusicIconPressRegularSlab,
    "regular": MusicIconRegularSlab,
  },
  "thumbprint": {
    "light": MusicIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": MusicIconDuoSemiboldUtility,
    "fill-semibold": MusicIconFillSemiboldUtility,
    "semibold": MusicIconSemiboldUtility,
  },
  "vellum": {
    "solid": MusicIconSolidVellum,
  },
  "whiteboard": {
    "semibold": MusicIconSemiboldWhiteboard,
  },
};

export const MusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
