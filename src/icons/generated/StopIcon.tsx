import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StopIconRegular as StopIconRegularChisel } from "../static/chisel/s.js";
import { StopIconLight as StopIconLightClassic, StopIconRegular as StopIconRegularClassic, StopIconSolid as StopIconSolidClassic, StopIconThin as StopIconThinClassic } from "../static/classic/s.js";
import { StopIconLight as StopIconLightDuotone, StopIconRegular as StopIconRegularDuotone, StopIconThin as StopIconThinDuotone } from "../static/duotone/s.js";
import { StopIconSolid as StopIconSolidEtch } from "../static/etch/s.js";
import { StopIconThin as StopIconThinGraphite } from "../static/graphite/s.js";
import { StopIconDuoRegular as StopIconDuoRegularJelly, StopIconFillRegular as StopIconFillRegularJelly, StopIconRegular as StopIconRegularJelly } from "../static/jelly/s.js";
import { StopIconSolid as StopIconSolidMosaic } from "../static/mosaic/s.js";
import { StopIconDuoSolid as StopIconDuoSolidNotdog, StopIconSolid as StopIconSolidNotdog } from "../static/notdog/s.js";
import { StopIconRegular as StopIconRegularPixel } from "../static/pixel/s.js";
import { StopIconLight as StopIconLightSharp, StopIconRegular as StopIconRegularSharp, StopIconSolid as StopIconSolidSharp, StopIconThin as StopIconThinSharp } from "../static/sharp/s.js";
import { StopIconLight as StopIconLightSharpDuotone, StopIconRegular as StopIconRegularSharpDuotone, StopIconThin as StopIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { StopIconDuoRegular as StopIconDuoRegularSlab, StopIconPressDuoRegular as StopIconPressDuoRegularSlab, StopIconPressRegular as StopIconPressRegularSlab, StopIconRegular as StopIconRegularSlab } from "../static/slab/s.js";
import { StopIconLight as StopIconLightThumbprint } from "../static/thumbprint/s.js";
import { StopIconDuoSemibold as StopIconDuoSemiboldUtility, StopIconFillSemibold as StopIconFillSemiboldUtility, StopIconSemibold as StopIconSemiboldUtility } from "../static/utility/s.js";
import { StopIconSolid as StopIconSolidVellum } from "../static/vellum/s.js";
import { StopIconSemibold as StopIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": StopIconRegularChisel,
  },
  "classic": {
    "light": StopIconLightClassic,
    "regular": StopIconRegularClassic,
    "solid": StopIconSolidClassic,
    "thin": StopIconThinClassic,
  },
  "duotone": {
    "light": StopIconLightDuotone,
    "regular": StopIconRegularDuotone,
    "thin": StopIconThinDuotone,
  },
  "etch": {
    "solid": StopIconSolidEtch,
  },
  "graphite": {
    "thin": StopIconThinGraphite,
  },
  "jelly": {
    "duo-regular": StopIconDuoRegularJelly,
    "fill-regular": StopIconFillRegularJelly,
    "regular": StopIconRegularJelly,
  },
  "mosaic": {
    "solid": StopIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": StopIconDuoSolidNotdog,
    "solid": StopIconSolidNotdog,
  },
  "pixel": {
    "regular": StopIconRegularPixel,
  },
  "sharp": {
    "light": StopIconLightSharp,
    "regular": StopIconRegularSharp,
    "solid": StopIconSolidSharp,
    "thin": StopIconThinSharp,
  },
  "sharp-duotone": {
    "light": StopIconLightSharpDuotone,
    "regular": StopIconRegularSharpDuotone,
    "thin": StopIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": StopIconDuoRegularSlab,
    "press-duo-regular": StopIconPressDuoRegularSlab,
    "press-regular": StopIconPressRegularSlab,
    "regular": StopIconRegularSlab,
  },
  "thumbprint": {
    "light": StopIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": StopIconDuoSemiboldUtility,
    "fill-semibold": StopIconFillSemiboldUtility,
    "semibold": StopIconSemiboldUtility,
  },
  "vellum": {
    "solid": StopIconSolidVellum,
  },
  "whiteboard": {
    "semibold": StopIconSemiboldWhiteboard,
  },
};

export const StopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
