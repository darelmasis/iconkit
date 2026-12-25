import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LifeRingIconRegular as LifeRingIconRegularChisel } from "../static/chisel/l.js";
import { LifeRingIconLight as LifeRingIconLightClassic, LifeRingIconRegular as LifeRingIconRegularClassic, LifeRingIconSolid as LifeRingIconSolidClassic, LifeRingIconThin as LifeRingIconThinClassic } from "../static/classic/l.js";
import { LifeRingIconDefault as LifeRingIconDefaultDuotone, LifeRingIconLight as LifeRingIconLightDuotone, LifeRingIconRegular as LifeRingIconRegularDuotone, LifeRingIconThin as LifeRingIconThinDuotone } from "../static/duotone/l.js";
import { LifeRingIconSolid as LifeRingIconSolidEtch } from "../static/etch/l.js";
import { LifeRingIconThin as LifeRingIconThinGraphite } from "../static/graphite/l.js";
import { LifeRingIconDuoRegular as LifeRingIconDuoRegularJelly, LifeRingIconFillRegular as LifeRingIconFillRegularJelly, LifeRingIconRegular as LifeRingIconRegularJelly } from "../static/jelly/l.js";
import { LifeRingIconSolid as LifeRingIconSolidMosaic } from "../static/mosaic/l.js";
import { LifeRingIconDuoSolid as LifeRingIconDuoSolidNotdog, LifeRingIconSolid as LifeRingIconSolidNotdog } from "../static/notdog/l.js";
import { LifeRingIconRegular as LifeRingIconRegularPixel } from "../static/pixel/l.js";
import { LifeRingIconLight as LifeRingIconLightSharp, LifeRingIconRegular as LifeRingIconRegularSharp, LifeRingIconSolid as LifeRingIconSolidSharp, LifeRingIconThin as LifeRingIconThinSharp } from "../static/sharp/l.js";
import { LifeRingIconLight as LifeRingIconLightSharpDuotone, LifeRingIconRegular as LifeRingIconRegularSharpDuotone, LifeRingIconSolid as LifeRingIconSolidSharpDuotone, LifeRingIconThin as LifeRingIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LifeRingIconDuoRegular as LifeRingIconDuoRegularSlab, LifeRingIconPressDuoRegular as LifeRingIconPressDuoRegularSlab, LifeRingIconPressRegular as LifeRingIconPressRegularSlab, LifeRingIconRegular as LifeRingIconRegularSlab } from "../static/slab/l.js";
import { LifeRingIconLight as LifeRingIconLightThumbprint } from "../static/thumbprint/l.js";
import { LifeRingIconDuoSemibold as LifeRingIconDuoSemiboldUtility, LifeRingIconFillSemibold as LifeRingIconFillSemiboldUtility, LifeRingIconSemibold as LifeRingIconSemiboldUtility } from "../static/utility/l.js";
import { LifeRingIconSolid as LifeRingIconSolidVellum } from "../static/vellum/l.js";
import { LifeRingIconSemibold as LifeRingIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": LifeRingIconRegularChisel,
  },
  "classic": {
    "light": LifeRingIconLightClassic,
    "regular": LifeRingIconRegularClassic,
    "solid": LifeRingIconSolidClassic,
    "thin": LifeRingIconThinClassic,
  },
  "duotone": {
    "default": LifeRingIconDefaultDuotone,
    "light": LifeRingIconLightDuotone,
    "regular": LifeRingIconRegularDuotone,
    "thin": LifeRingIconThinDuotone,
  },
  "etch": {
    "solid": LifeRingIconSolidEtch,
  },
  "graphite": {
    "thin": LifeRingIconThinGraphite,
  },
  "jelly": {
    "duo-regular": LifeRingIconDuoRegularJelly,
    "fill-regular": LifeRingIconFillRegularJelly,
    "regular": LifeRingIconRegularJelly,
  },
  "mosaic": {
    "solid": LifeRingIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": LifeRingIconDuoSolidNotdog,
    "solid": LifeRingIconSolidNotdog,
  },
  "pixel": {
    "regular": LifeRingIconRegularPixel,
  },
  "sharp": {
    "light": LifeRingIconLightSharp,
    "regular": LifeRingIconRegularSharp,
    "solid": LifeRingIconSolidSharp,
    "thin": LifeRingIconThinSharp,
  },
  "sharp-duotone": {
    "light": LifeRingIconLightSharpDuotone,
    "regular": LifeRingIconRegularSharpDuotone,
    "solid": LifeRingIconSolidSharpDuotone,
    "thin": LifeRingIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": LifeRingIconDuoRegularSlab,
    "press-duo-regular": LifeRingIconPressDuoRegularSlab,
    "press-regular": LifeRingIconPressRegularSlab,
    "regular": LifeRingIconRegularSlab,
  },
  "thumbprint": {
    "light": LifeRingIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": LifeRingIconDuoSemiboldUtility,
    "fill-semibold": LifeRingIconFillSemiboldUtility,
    "semibold": LifeRingIconSemiboldUtility,
  },
  "vellum": {
    "solid": LifeRingIconSolidVellum,
  },
  "whiteboard": {
    "semibold": LifeRingIconSemiboldWhiteboard,
  },
};

export const LifeRingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
