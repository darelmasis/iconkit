import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SkullIconRegular as SkullIconRegularChisel } from "../static/chisel/s.js";
import { SkullIconLight as SkullIconLightClassic, SkullIconRegular as SkullIconRegularClassic, SkullIconSolid as SkullIconSolidClassic, SkullIconThin as SkullIconThinClassic } from "../static/classic/s.js";
import { SkullIconDefault as SkullIconDefaultDuotone, SkullIconLight as SkullIconLightDuotone, SkullIconRegular as SkullIconRegularDuotone, SkullIconThin as SkullIconThinDuotone } from "../static/duotone/s.js";
import { SkullIconSolid as SkullIconSolidEtch } from "../static/etch/s.js";
import { SkullIconThin as SkullIconThinGraphite } from "../static/graphite/s.js";
import { SkullIconDuoRegular as SkullIconDuoRegularJelly, SkullIconFillRegular as SkullIconFillRegularJelly, SkullIconRegular as SkullIconRegularJelly } from "../static/jelly/s.js";
import { SkullIconSolid as SkullIconSolidMosaic } from "../static/mosaic/s.js";
import { SkullIconDuoSolid as SkullIconDuoSolidNotdog, SkullIconSolid as SkullIconSolidNotdog } from "../static/notdog/s.js";
import { SkullIconRegular as SkullIconRegularPixel } from "../static/pixel/s.js";
import { SkullIconLight as SkullIconLightSharp, SkullIconRegular as SkullIconRegularSharp, SkullIconSolid as SkullIconSolidSharp, SkullIconThin as SkullIconThinSharp } from "../static/sharp/s.js";
import { SkullIconLight as SkullIconLightSharpDuotone, SkullIconRegular as SkullIconRegularSharpDuotone, SkullIconSolid as SkullIconSolidSharpDuotone, SkullIconThin as SkullIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SkullIconDuoRegular as SkullIconDuoRegularSlab, SkullIconPressDuoRegular as SkullIconPressDuoRegularSlab, SkullIconPressRegular as SkullIconPressRegularSlab, SkullIconRegular as SkullIconRegularSlab } from "../static/slab/s.js";
import { SkullIconLight as SkullIconLightThumbprint } from "../static/thumbprint/s.js";
import { SkullIconDuoSemibold as SkullIconDuoSemiboldUtility, SkullIconFillSemibold as SkullIconFillSemiboldUtility, SkullIconSemibold as SkullIconSemiboldUtility } from "../static/utility/s.js";
import { SkullIconSolid as SkullIconSolidVellum } from "../static/vellum/s.js";
import { SkullIconSemibold as SkullIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": SkullIconRegularChisel,
  },
  "classic": {
    "light": SkullIconLightClassic,
    "regular": SkullIconRegularClassic,
    "solid": SkullIconSolidClassic,
    "thin": SkullIconThinClassic,
  },
  "duotone": {
    "default": SkullIconDefaultDuotone,
    "light": SkullIconLightDuotone,
    "regular": SkullIconRegularDuotone,
    "thin": SkullIconThinDuotone,
  },
  "etch": {
    "solid": SkullIconSolidEtch,
  },
  "graphite": {
    "thin": SkullIconThinGraphite,
  },
  "jelly": {
    "duo-regular": SkullIconDuoRegularJelly,
    "fill-regular": SkullIconFillRegularJelly,
    "regular": SkullIconRegularJelly,
  },
  "mosaic": {
    "solid": SkullIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": SkullIconDuoSolidNotdog,
    "solid": SkullIconSolidNotdog,
  },
  "pixel": {
    "regular": SkullIconRegularPixel,
  },
  "sharp": {
    "light": SkullIconLightSharp,
    "regular": SkullIconRegularSharp,
    "solid": SkullIconSolidSharp,
    "thin": SkullIconThinSharp,
  },
  "sharp-duotone": {
    "light": SkullIconLightSharpDuotone,
    "regular": SkullIconRegularSharpDuotone,
    "solid": SkullIconSolidSharpDuotone,
    "thin": SkullIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": SkullIconDuoRegularSlab,
    "press-duo-regular": SkullIconPressDuoRegularSlab,
    "press-regular": SkullIconPressRegularSlab,
    "regular": SkullIconRegularSlab,
  },
  "thumbprint": {
    "light": SkullIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": SkullIconDuoSemiboldUtility,
    "fill-semibold": SkullIconFillSemiboldUtility,
    "semibold": SkullIconSemiboldUtility,
  },
  "vellum": {
    "solid": SkullIconSolidVellum,
  },
  "whiteboard": {
    "semibold": SkullIconSemiboldWhiteboard,
  },
};

export const SkullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
