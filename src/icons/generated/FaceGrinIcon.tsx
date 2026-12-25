import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceGrinIconRegular as FaceGrinIconRegularChisel } from "../static/chisel/f.js";
import { FaceGrinIconLight as FaceGrinIconLightClassic, FaceGrinIconRegular as FaceGrinIconRegularClassic, FaceGrinIconSolid as FaceGrinIconSolidClassic, FaceGrinIconThin as FaceGrinIconThinClassic } from "../static/classic/f.js";
import { FaceGrinIconDefault as FaceGrinIconDefaultDuotone, FaceGrinIconLight as FaceGrinIconLightDuotone, FaceGrinIconRegular as FaceGrinIconRegularDuotone, FaceGrinIconThin as FaceGrinIconThinDuotone } from "../static/duotone/f.js";
import { FaceGrinIconSolid as FaceGrinIconSolidEtch } from "../static/etch/f.js";
import { FaceGrinIconThin as FaceGrinIconThinGraphite } from "../static/graphite/f.js";
import { FaceGrinIconDuoRegular as FaceGrinIconDuoRegularJelly, FaceGrinIconFillRegular as FaceGrinIconFillRegularJelly, FaceGrinIconRegular as FaceGrinIconRegularJelly } from "../static/jelly/f.js";
import { FaceGrinIconSolid as FaceGrinIconSolidMosaic } from "../static/mosaic/f.js";
import { FaceGrinIconDuoSolid as FaceGrinIconDuoSolidNotdog, FaceGrinIconSolid as FaceGrinIconSolidNotdog } from "../static/notdog/f.js";
import { FaceGrinIconRegular as FaceGrinIconRegularPixel } from "../static/pixel/f.js";
import { FaceGrinIconLight as FaceGrinIconLightSharp, FaceGrinIconRegular as FaceGrinIconRegularSharp, FaceGrinIconSolid as FaceGrinIconSolidSharp, FaceGrinIconThin as FaceGrinIconThinSharp } from "../static/sharp/f.js";
import { FaceGrinIconLight as FaceGrinIconLightSharpDuotone, FaceGrinIconRegular as FaceGrinIconRegularSharpDuotone, FaceGrinIconSolid as FaceGrinIconSolidSharpDuotone, FaceGrinIconThin as FaceGrinIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FaceGrinIconDuoRegular as FaceGrinIconDuoRegularSlab, FaceGrinIconPressDuoRegular as FaceGrinIconPressDuoRegularSlab, FaceGrinIconPressRegular as FaceGrinIconPressRegularSlab, FaceGrinIconRegular as FaceGrinIconRegularSlab } from "../static/slab/f.js";
import { FaceGrinIconLight as FaceGrinIconLightThumbprint } from "../static/thumbprint/f.js";
import { FaceGrinIconSolid as FaceGrinIconSolidVellum } from "../static/vellum/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": FaceGrinIconRegularChisel,
  },
  "classic": {
    "light": FaceGrinIconLightClassic,
    "regular": FaceGrinIconRegularClassic,
    "solid": FaceGrinIconSolidClassic,
    "thin": FaceGrinIconThinClassic,
  },
  "duotone": {
    "default": FaceGrinIconDefaultDuotone,
    "light": FaceGrinIconLightDuotone,
    "regular": FaceGrinIconRegularDuotone,
    "thin": FaceGrinIconThinDuotone,
  },
  "etch": {
    "solid": FaceGrinIconSolidEtch,
  },
  "graphite": {
    "thin": FaceGrinIconThinGraphite,
  },
  "jelly": {
    "duo-regular": FaceGrinIconDuoRegularJelly,
    "fill-regular": FaceGrinIconFillRegularJelly,
    "regular": FaceGrinIconRegularJelly,
  },
  "mosaic": {
    "solid": FaceGrinIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": FaceGrinIconDuoSolidNotdog,
    "solid": FaceGrinIconSolidNotdog,
  },
  "pixel": {
    "regular": FaceGrinIconRegularPixel,
  },
  "sharp": {
    "light": FaceGrinIconLightSharp,
    "regular": FaceGrinIconRegularSharp,
    "solid": FaceGrinIconSolidSharp,
    "thin": FaceGrinIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceGrinIconLightSharpDuotone,
    "regular": FaceGrinIconRegularSharpDuotone,
    "solid": FaceGrinIconSolidSharpDuotone,
    "thin": FaceGrinIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": FaceGrinIconDuoRegularSlab,
    "press-duo-regular": FaceGrinIconPressDuoRegularSlab,
    "press-regular": FaceGrinIconPressRegularSlab,
    "regular": FaceGrinIconRegularSlab,
  },
  "thumbprint": {
    "light": FaceGrinIconLightThumbprint,
  },
  "vellum": {
    "solid": FaceGrinIconSolidVellum,
  },
};

export const FaceGrinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
