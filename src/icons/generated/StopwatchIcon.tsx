import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StopwatchIconRegular as StopwatchIconRegularChisel } from "../static/chisel/s.js";
import { StopwatchIconLight as StopwatchIconLightClassic, StopwatchIconRegular as StopwatchIconRegularClassic, StopwatchIconSolid as StopwatchIconSolidClassic, StopwatchIconThin as StopwatchIconThinClassic } from "../static/classic/s.js";
import { StopwatchIconDefault as StopwatchIconDefaultDuotone, StopwatchIconLight as StopwatchIconLightDuotone, StopwatchIconRegular as StopwatchIconRegularDuotone, StopwatchIconThin as StopwatchIconThinDuotone } from "../static/duotone/s.js";
import { StopwatchIconSolid as StopwatchIconSolidEtch } from "../static/etch/s.js";
import { StopwatchIconThin as StopwatchIconThinGraphite } from "../static/graphite/s.js";
import { StopwatchIconDuoRegular as StopwatchIconDuoRegularJelly, StopwatchIconFillRegular as StopwatchIconFillRegularJelly, StopwatchIconRegular as StopwatchIconRegularJelly } from "../static/jelly/s.js";
import { StopwatchIconSolid as StopwatchIconSolidMosaic } from "../static/mosaic/s.js";
import { StopwatchIconDuoSolid as StopwatchIconDuoSolidNotdog, StopwatchIconSolid as StopwatchIconSolidNotdog } from "../static/notdog/s.js";
import { StopwatchIconRegular as StopwatchIconRegularPixel } from "../static/pixel/s.js";
import { StopwatchIconLight as StopwatchIconLightSharp, StopwatchIconRegular as StopwatchIconRegularSharp, StopwatchIconSolid as StopwatchIconSolidSharp, StopwatchIconThin as StopwatchIconThinSharp } from "../static/sharp/s.js";
import { StopwatchIconLight as StopwatchIconLightSharpDuotone, StopwatchIconRegular as StopwatchIconRegularSharpDuotone, StopwatchIconSolid as StopwatchIconSolidSharpDuotone, StopwatchIconThin as StopwatchIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { StopwatchIconDuoRegular as StopwatchIconDuoRegularSlab, StopwatchIconPressDuoRegular as StopwatchIconPressDuoRegularSlab, StopwatchIconPressRegular as StopwatchIconPressRegularSlab, StopwatchIconRegular as StopwatchIconRegularSlab } from "../static/slab/s.js";
import { StopwatchIconLight as StopwatchIconLightThumbprint } from "../static/thumbprint/s.js";
import { StopwatchIconDuoSemibold as StopwatchIconDuoSemiboldUtility, StopwatchIconFillSemibold as StopwatchIconFillSemiboldUtility, StopwatchIconSemibold as StopwatchIconSemiboldUtility } from "../static/utility/s.js";
import { StopwatchIconSolid as StopwatchIconSolidVellum } from "../static/vellum/s.js";
import { StopwatchIconSemibold as StopwatchIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": StopwatchIconRegularChisel,
  },
  "classic": {
    "light": StopwatchIconLightClassic,
    "regular": StopwatchIconRegularClassic,
    "solid": StopwatchIconSolidClassic,
    "thin": StopwatchIconThinClassic,
  },
  "duotone": {
    "default": StopwatchIconDefaultDuotone,
    "light": StopwatchIconLightDuotone,
    "regular": StopwatchIconRegularDuotone,
    "thin": StopwatchIconThinDuotone,
  },
  "etch": {
    "solid": StopwatchIconSolidEtch,
  },
  "graphite": {
    "thin": StopwatchIconThinGraphite,
  },
  "jelly": {
    "duo-regular": StopwatchIconDuoRegularJelly,
    "fill-regular": StopwatchIconFillRegularJelly,
    "regular": StopwatchIconRegularJelly,
  },
  "mosaic": {
    "solid": StopwatchIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": StopwatchIconDuoSolidNotdog,
    "solid": StopwatchIconSolidNotdog,
  },
  "pixel": {
    "regular": StopwatchIconRegularPixel,
  },
  "sharp": {
    "light": StopwatchIconLightSharp,
    "regular": StopwatchIconRegularSharp,
    "solid": StopwatchIconSolidSharp,
    "thin": StopwatchIconThinSharp,
  },
  "sharp-duotone": {
    "light": StopwatchIconLightSharpDuotone,
    "regular": StopwatchIconRegularSharpDuotone,
    "solid": StopwatchIconSolidSharpDuotone,
    "thin": StopwatchIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": StopwatchIconDuoRegularSlab,
    "press-duo-regular": StopwatchIconPressDuoRegularSlab,
    "press-regular": StopwatchIconPressRegularSlab,
    "regular": StopwatchIconRegularSlab,
  },
  "thumbprint": {
    "light": StopwatchIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": StopwatchIconDuoSemiboldUtility,
    "fill-semibold": StopwatchIconFillSemiboldUtility,
    "semibold": StopwatchIconSemiboldUtility,
  },
  "vellum": {
    "solid": StopwatchIconSolidVellum,
  },
  "whiteboard": {
    "semibold": StopwatchIconSemiboldWhiteboard,
  },
};

export const StopwatchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
