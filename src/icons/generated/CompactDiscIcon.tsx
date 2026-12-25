import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CompactDiscIconRegular as CompactDiscIconRegularChisel } from "../static/chisel/c.js";
import { CompactDiscIconLight as CompactDiscIconLightClassic, CompactDiscIconRegular as CompactDiscIconRegularClassic, CompactDiscIconSolid as CompactDiscIconSolidClassic, CompactDiscIconThin as CompactDiscIconThinClassic } from "../static/classic/c.js";
import { CompactDiscIconDefault as CompactDiscIconDefaultDuotone, CompactDiscIconLight as CompactDiscIconLightDuotone, CompactDiscIconRegular as CompactDiscIconRegularDuotone, CompactDiscIconThin as CompactDiscIconThinDuotone } from "../static/duotone/c.js";
import { CompactDiscIconSolid as CompactDiscIconSolidEtch } from "../static/etch/c.js";
import { CompactDiscIconThin as CompactDiscIconThinGraphite } from "../static/graphite/c.js";
import { CompactDiscIconDuoRegular as CompactDiscIconDuoRegularJelly, CompactDiscIconFillRegular as CompactDiscIconFillRegularJelly, CompactDiscIconRegular as CompactDiscIconRegularJelly } from "../static/jelly/c.js";
import { CompactDiscIconSolid as CompactDiscIconSolidMosaic } from "../static/mosaic/c.js";
import { CompactDiscIconDuoSolid as CompactDiscIconDuoSolidNotdog, CompactDiscIconSolid as CompactDiscIconSolidNotdog } from "../static/notdog/c.js";
import { CompactDiscIconRegular as CompactDiscIconRegularPixel } from "../static/pixel/c.js";
import { CompactDiscIconLight as CompactDiscIconLightSharp, CompactDiscIconRegular as CompactDiscIconRegularSharp, CompactDiscIconSolid as CompactDiscIconSolidSharp, CompactDiscIconThin as CompactDiscIconThinSharp } from "../static/sharp/c.js";
import { CompactDiscIconLight as CompactDiscIconLightSharpDuotone, CompactDiscIconRegular as CompactDiscIconRegularSharpDuotone, CompactDiscIconSolid as CompactDiscIconSolidSharpDuotone, CompactDiscIconThin as CompactDiscIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CompactDiscIconDuoRegular as CompactDiscIconDuoRegularSlab, CompactDiscIconPressDuoRegular as CompactDiscIconPressDuoRegularSlab, CompactDiscIconPressRegular as CompactDiscIconPressRegularSlab, CompactDiscIconRegular as CompactDiscIconRegularSlab } from "../static/slab/c.js";
import { CompactDiscIconLight as CompactDiscIconLightThumbprint } from "../static/thumbprint/c.js";
import { CompactDiscIconDuoSemibold as CompactDiscIconDuoSemiboldUtility, CompactDiscIconFillSemibold as CompactDiscIconFillSemiboldUtility, CompactDiscIconSemibold as CompactDiscIconSemiboldUtility } from "../static/utility/c.js";
import { CompactDiscIconSolid as CompactDiscIconSolidVellum } from "../static/vellum/c.js";
import { CompactDiscIconSemibold as CompactDiscIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CompactDiscIconRegularChisel,
  },
  "classic": {
    "light": CompactDiscIconLightClassic,
    "regular": CompactDiscIconRegularClassic,
    "solid": CompactDiscIconSolidClassic,
    "thin": CompactDiscIconThinClassic,
  },
  "duotone": {
    "default": CompactDiscIconDefaultDuotone,
    "light": CompactDiscIconLightDuotone,
    "regular": CompactDiscIconRegularDuotone,
    "thin": CompactDiscIconThinDuotone,
  },
  "etch": {
    "solid": CompactDiscIconSolidEtch,
  },
  "graphite": {
    "thin": CompactDiscIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CompactDiscIconDuoRegularJelly,
    "fill-regular": CompactDiscIconFillRegularJelly,
    "regular": CompactDiscIconRegularJelly,
  },
  "mosaic": {
    "solid": CompactDiscIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CompactDiscIconDuoSolidNotdog,
    "solid": CompactDiscIconSolidNotdog,
  },
  "pixel": {
    "regular": CompactDiscIconRegularPixel,
  },
  "sharp": {
    "light": CompactDiscIconLightSharp,
    "regular": CompactDiscIconRegularSharp,
    "solid": CompactDiscIconSolidSharp,
    "thin": CompactDiscIconThinSharp,
  },
  "sharp-duotone": {
    "light": CompactDiscIconLightSharpDuotone,
    "regular": CompactDiscIconRegularSharpDuotone,
    "solid": CompactDiscIconSolidSharpDuotone,
    "thin": CompactDiscIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CompactDiscIconDuoRegularSlab,
    "press-duo-regular": CompactDiscIconPressDuoRegularSlab,
    "press-regular": CompactDiscIconPressRegularSlab,
    "regular": CompactDiscIconRegularSlab,
  },
  "thumbprint": {
    "light": CompactDiscIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CompactDiscIconDuoSemiboldUtility,
    "fill-semibold": CompactDiscIconFillSemiboldUtility,
    "semibold": CompactDiscIconSemiboldUtility,
  },
  "vellum": {
    "solid": CompactDiscIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CompactDiscIconSemiboldWhiteboard,
  },
};

export const CompactDiscIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
