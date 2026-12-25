import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VolumeIconRegular as VolumeIconRegularChisel } from "../static/chisel/v.js";
import { VolumeIconLight as VolumeIconLightClassic, VolumeIconRegular as VolumeIconRegularClassic, VolumeIconSolid as VolumeIconSolidClassic, VolumeIconThin as VolumeIconThinClassic } from "../static/classic/v.js";
import { VolumeIconDefault as VolumeIconDefaultDuotone, VolumeIconLight as VolumeIconLightDuotone, VolumeIconRegular as VolumeIconRegularDuotone, VolumeIconThin as VolumeIconThinDuotone } from "../static/duotone/v.js";
import { VolumeIconSolid as VolumeIconSolidEtch } from "../static/etch/v.js";
import { VolumeIconThin as VolumeIconThinGraphite } from "../static/graphite/v.js";
import { VolumeIconDuoRegular as VolumeIconDuoRegularJelly, VolumeIconFillRegular as VolumeIconFillRegularJelly, VolumeIconRegular as VolumeIconRegularJelly } from "../static/jelly/v.js";
import { VolumeIconSolid as VolumeIconSolidMosaic } from "../static/mosaic/v.js";
import { VolumeIconDuoSolid as VolumeIconDuoSolidNotdog, VolumeIconSolid as VolumeIconSolidNotdog } from "../static/notdog/v.js";
import { VolumeIconRegular as VolumeIconRegularPixel } from "../static/pixel/v.js";
import { VolumeIconLight as VolumeIconLightSharp, VolumeIconRegular as VolumeIconRegularSharp, VolumeIconSolid as VolumeIconSolidSharp, VolumeIconThin as VolumeIconThinSharp } from "../static/sharp/v.js";
import { VolumeIconLight as VolumeIconLightSharpDuotone, VolumeIconRegular as VolumeIconRegularSharpDuotone, VolumeIconSolid as VolumeIconSolidSharpDuotone, VolumeIconThin as VolumeIconThinSharpDuotone } from "../static/sharp-duotone/v.js";
import { VolumeIconDuoRegular as VolumeIconDuoRegularSlab, VolumeIconPressDuoRegular as VolumeIconPressDuoRegularSlab, VolumeIconPressRegular as VolumeIconPressRegularSlab, VolumeIconRegular as VolumeIconRegularSlab } from "../static/slab/v.js";
import { VolumeIconLight as VolumeIconLightThumbprint } from "../static/thumbprint/v.js";
import { VolumeIconDuoSemibold as VolumeIconDuoSemiboldUtility, VolumeIconFillSemibold as VolumeIconFillSemiboldUtility, VolumeIconSemibold as VolumeIconSemiboldUtility } from "../static/utility/v.js";
import { VolumeIconSolid as VolumeIconSolidVellum } from "../static/vellum/v.js";
import { VolumeIconSemibold as VolumeIconSemiboldWhiteboard } from "../static/whiteboard/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": VolumeIconRegularChisel,
  },
  "classic": {
    "light": VolumeIconLightClassic,
    "regular": VolumeIconRegularClassic,
    "solid": VolumeIconSolidClassic,
    "thin": VolumeIconThinClassic,
  },
  "duotone": {
    "default": VolumeIconDefaultDuotone,
    "light": VolumeIconLightDuotone,
    "regular": VolumeIconRegularDuotone,
    "thin": VolumeIconThinDuotone,
  },
  "etch": {
    "solid": VolumeIconSolidEtch,
  },
  "graphite": {
    "thin": VolumeIconThinGraphite,
  },
  "jelly": {
    "duo-regular": VolumeIconDuoRegularJelly,
    "fill-regular": VolumeIconFillRegularJelly,
    "regular": VolumeIconRegularJelly,
  },
  "mosaic": {
    "solid": VolumeIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": VolumeIconDuoSolidNotdog,
    "solid": VolumeIconSolidNotdog,
  },
  "pixel": {
    "regular": VolumeIconRegularPixel,
  },
  "sharp": {
    "light": VolumeIconLightSharp,
    "regular": VolumeIconRegularSharp,
    "solid": VolumeIconSolidSharp,
    "thin": VolumeIconThinSharp,
  },
  "sharp-duotone": {
    "light": VolumeIconLightSharpDuotone,
    "regular": VolumeIconRegularSharpDuotone,
    "solid": VolumeIconSolidSharpDuotone,
    "thin": VolumeIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": VolumeIconDuoRegularSlab,
    "press-duo-regular": VolumeIconPressDuoRegularSlab,
    "press-regular": VolumeIconPressRegularSlab,
    "regular": VolumeIconRegularSlab,
  },
  "thumbprint": {
    "light": VolumeIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": VolumeIconDuoSemiboldUtility,
    "fill-semibold": VolumeIconFillSemiboldUtility,
    "semibold": VolumeIconSemiboldUtility,
  },
  "vellum": {
    "solid": VolumeIconSolidVellum,
  },
  "whiteboard": {
    "semibold": VolumeIconSemiboldWhiteboard,
  },
};

export const VolumeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
