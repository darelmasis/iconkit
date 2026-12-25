import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlassMartiniAltIconRegular as GlassMartiniAltIconRegularChisel } from "../static/chisel/g.js";
import { GlassMartiniAltIconLight as GlassMartiniAltIconLightClassic, GlassMartiniAltIconRegular as GlassMartiniAltIconRegularClassic, GlassMartiniAltIconSolid as GlassMartiniAltIconSolidClassic, GlassMartiniAltIconThin as GlassMartiniAltIconThinClassic } from "../static/classic/g.js";
import { GlassMartiniAltIconDefault as GlassMartiniAltIconDefaultDuotone, GlassMartiniAltIconLight as GlassMartiniAltIconLightDuotone, GlassMartiniAltIconRegular as GlassMartiniAltIconRegularDuotone, GlassMartiniAltIconThin as GlassMartiniAltIconThinDuotone } from "../static/duotone/g.js";
import { GlassMartiniAltIconSolid as GlassMartiniAltIconSolidEtch } from "../static/etch/g.js";
import { GlassMartiniAltIconThin as GlassMartiniAltIconThinGraphite } from "../static/graphite/g.js";
import { GlassMartiniAltIconDuoRegular as GlassMartiniAltIconDuoRegularJelly, GlassMartiniAltIconFillRegular as GlassMartiniAltIconFillRegularJelly, GlassMartiniAltIconRegular as GlassMartiniAltIconRegularJelly } from "../static/jelly/g.js";
import { GlassMartiniAltIconSolid as GlassMartiniAltIconSolidMosaic } from "../static/mosaic/g.js";
import { GlassMartiniAltIconDuoSolid as GlassMartiniAltIconDuoSolidNotdog, GlassMartiniAltIconSolid as GlassMartiniAltIconSolidNotdog } from "../static/notdog/g.js";
import { GlassMartiniAltIconRegular as GlassMartiniAltIconRegularPixel } from "../static/pixel/g.js";
import { GlassMartiniAltIconLight as GlassMartiniAltIconLightSharp, GlassMartiniAltIconRegular as GlassMartiniAltIconRegularSharp, GlassMartiniAltIconSolid as GlassMartiniAltIconSolidSharp, GlassMartiniAltIconThin as GlassMartiniAltIconThinSharp } from "../static/sharp/g.js";
import { GlassMartiniAltIconLight as GlassMartiniAltIconLightSharpDuotone, GlassMartiniAltIconRegular as GlassMartiniAltIconRegularSharpDuotone, GlassMartiniAltIconSolid as GlassMartiniAltIconSolidSharpDuotone, GlassMartiniAltIconThin as GlassMartiniAltIconThinSharpDuotone } from "../static/sharp-duotone/g.js";
import { GlassMartiniAltIconDuoRegular as GlassMartiniAltIconDuoRegularSlab, GlassMartiniAltIconPressDuoRegular as GlassMartiniAltIconPressDuoRegularSlab, GlassMartiniAltIconPressRegular as GlassMartiniAltIconPressRegularSlab, GlassMartiniAltIconRegular as GlassMartiniAltIconRegularSlab } from "../static/slab/g.js";
import { GlassMartiniAltIconLight as GlassMartiniAltIconLightThumbprint } from "../static/thumbprint/g.js";
import { GlassMartiniAltIconDuoSemibold as GlassMartiniAltIconDuoSemiboldUtility, GlassMartiniAltIconFillSemibold as GlassMartiniAltIconFillSemiboldUtility, GlassMartiniAltIconSemibold as GlassMartiniAltIconSemiboldUtility } from "../static/utility/g.js";
import { GlassMartiniAltIconSolid as GlassMartiniAltIconSolidVellum } from "../static/vellum/g.js";
import { GlassMartiniAltIconSemibold as GlassMartiniAltIconSemiboldWhiteboard } from "../static/whiteboard/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": GlassMartiniAltIconRegularChisel,
  },
  "classic": {
    "light": GlassMartiniAltIconLightClassic,
    "regular": GlassMartiniAltIconRegularClassic,
    "solid": GlassMartiniAltIconSolidClassic,
    "thin": GlassMartiniAltIconThinClassic,
  },
  "duotone": {
    "default": GlassMartiniAltIconDefaultDuotone,
    "light": GlassMartiniAltIconLightDuotone,
    "regular": GlassMartiniAltIconRegularDuotone,
    "thin": GlassMartiniAltIconThinDuotone,
  },
  "etch": {
    "solid": GlassMartiniAltIconSolidEtch,
  },
  "graphite": {
    "thin": GlassMartiniAltIconThinGraphite,
  },
  "jelly": {
    "duo-regular": GlassMartiniAltIconDuoRegularJelly,
    "fill-regular": GlassMartiniAltIconFillRegularJelly,
    "regular": GlassMartiniAltIconRegularJelly,
  },
  "mosaic": {
    "solid": GlassMartiniAltIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": GlassMartiniAltIconDuoSolidNotdog,
    "solid": GlassMartiniAltIconSolidNotdog,
  },
  "pixel": {
    "regular": GlassMartiniAltIconRegularPixel,
  },
  "sharp": {
    "light": GlassMartiniAltIconLightSharp,
    "regular": GlassMartiniAltIconRegularSharp,
    "solid": GlassMartiniAltIconSolidSharp,
    "thin": GlassMartiniAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlassMartiniAltIconLightSharpDuotone,
    "regular": GlassMartiniAltIconRegularSharpDuotone,
    "solid": GlassMartiniAltIconSolidSharpDuotone,
    "thin": GlassMartiniAltIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": GlassMartiniAltIconDuoRegularSlab,
    "press-duo-regular": GlassMartiniAltIconPressDuoRegularSlab,
    "press-regular": GlassMartiniAltIconPressRegularSlab,
    "regular": GlassMartiniAltIconRegularSlab,
  },
  "thumbprint": {
    "light": GlassMartiniAltIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": GlassMartiniAltIconDuoSemiboldUtility,
    "fill-semibold": GlassMartiniAltIconFillSemiboldUtility,
    "semibold": GlassMartiniAltIconSemiboldUtility,
  },
  "vellum": {
    "solid": GlassMartiniAltIconSolidVellum,
  },
  "whiteboard": {
    "semibold": GlassMartiniAltIconSemiboldWhiteboard,
  },
};

export const GlassMartiniAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
