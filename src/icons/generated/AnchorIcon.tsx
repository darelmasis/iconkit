import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AnchorIconRegular as AnchorIconRegularChisel } from "../static/chisel/a.js";
import { AnchorIconLight as AnchorIconLightClassic, AnchorIconRegular as AnchorIconRegularClassic, AnchorIconSolid as AnchorIconSolidClassic, AnchorIconThin as AnchorIconThinClassic } from "../static/classic/a.js";
import { AnchorIconDefault as AnchorIconDefaultDuotone, AnchorIconLight as AnchorIconLightDuotone, AnchorIconRegular as AnchorIconRegularDuotone, AnchorIconThin as AnchorIconThinDuotone } from "../static/duotone/a.js";
import { AnchorIconSolid as AnchorIconSolidEtch } from "../static/etch/a.js";
import { AnchorIconThin as AnchorIconThinGraphite } from "../static/graphite/a.js";
import { AnchorIconDuoRegular as AnchorIconDuoRegularJelly, AnchorIconFillRegular as AnchorIconFillRegularJelly, AnchorIconRegular as AnchorIconRegularJelly } from "../static/jelly/a.js";
import { AnchorIconSolid as AnchorIconSolidMosaic } from "../static/mosaic/a.js";
import { AnchorIconDuoSolid as AnchorIconDuoSolidNotdog, AnchorIconSolid as AnchorIconSolidNotdog } from "../static/notdog/a.js";
import { AnchorIconRegular as AnchorIconRegularPixel } from "../static/pixel/a.js";
import { AnchorIconLight as AnchorIconLightSharp, AnchorIconRegular as AnchorIconRegularSharp, AnchorIconSolid as AnchorIconSolidSharp, AnchorIconThin as AnchorIconThinSharp } from "../static/sharp/a.js";
import { AnchorIconLight as AnchorIconLightSharpDuotone, AnchorIconRegular as AnchorIconRegularSharpDuotone, AnchorIconSolid as AnchorIconSolidSharpDuotone, AnchorIconThin as AnchorIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AnchorIconDuoRegular as AnchorIconDuoRegularSlab, AnchorIconPressDuoRegular as AnchorIconPressDuoRegularSlab, AnchorIconPressRegular as AnchorIconPressRegularSlab, AnchorIconRegular as AnchorIconRegularSlab } from "../static/slab/a.js";
import { AnchorIconLight as AnchorIconLightThumbprint } from "../static/thumbprint/a.js";
import { AnchorIconDuoSemibold as AnchorIconDuoSemiboldUtility, AnchorIconFillSemibold as AnchorIconFillSemiboldUtility, AnchorIconSemibold as AnchorIconSemiboldUtility } from "../static/utility/a.js";
import { AnchorIconSolid as AnchorIconSolidVellum } from "../static/vellum/a.js";
import { AnchorIconSemibold as AnchorIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": AnchorIconRegularChisel,
  },
  "classic": {
    "light": AnchorIconLightClassic,
    "regular": AnchorIconRegularClassic,
    "solid": AnchorIconSolidClassic,
    "thin": AnchorIconThinClassic,
  },
  "duotone": {
    "default": AnchorIconDefaultDuotone,
    "light": AnchorIconLightDuotone,
    "regular": AnchorIconRegularDuotone,
    "thin": AnchorIconThinDuotone,
  },
  "etch": {
    "solid": AnchorIconSolidEtch,
  },
  "graphite": {
    "thin": AnchorIconThinGraphite,
  },
  "jelly": {
    "duo-regular": AnchorIconDuoRegularJelly,
    "fill-regular": AnchorIconFillRegularJelly,
    "regular": AnchorIconRegularJelly,
  },
  "mosaic": {
    "solid": AnchorIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": AnchorIconDuoSolidNotdog,
    "solid": AnchorIconSolidNotdog,
  },
  "pixel": {
    "regular": AnchorIconRegularPixel,
  },
  "sharp": {
    "light": AnchorIconLightSharp,
    "regular": AnchorIconRegularSharp,
    "solid": AnchorIconSolidSharp,
    "thin": AnchorIconThinSharp,
  },
  "sharp-duotone": {
    "light": AnchorIconLightSharpDuotone,
    "regular": AnchorIconRegularSharpDuotone,
    "solid": AnchorIconSolidSharpDuotone,
    "thin": AnchorIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": AnchorIconDuoRegularSlab,
    "press-duo-regular": AnchorIconPressDuoRegularSlab,
    "press-regular": AnchorIconPressRegularSlab,
    "regular": AnchorIconRegularSlab,
  },
  "thumbprint": {
    "light": AnchorIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": AnchorIconDuoSemiboldUtility,
    "fill-semibold": AnchorIconFillSemiboldUtility,
    "semibold": AnchorIconSemiboldUtility,
  },
  "vellum": {
    "solid": AnchorIconSolidVellum,
  },
  "whiteboard": {
    "semibold": AnchorIconSemiboldWhiteboard,
  },
};

export const AnchorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
