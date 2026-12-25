import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareIconRegular as SquareIconRegularChisel } from "../static/chisel/s.js";
import { SquareIconLight as SquareIconLightClassic, SquareIconRegular as SquareIconRegularClassic, SquareIconSolid as SquareIconSolidClassic, SquareIconThin as SquareIconThinClassic } from "../static/classic/s.js";
import { SquareIconLight as SquareIconLightDuotone, SquareIconRegular as SquareIconRegularDuotone, SquareIconThin as SquareIconThinDuotone } from "../static/duotone/s.js";
import { SquareIconSolid as SquareIconSolidEtch } from "../static/etch/s.js";
import { SquareIconThin as SquareIconThinGraphite } from "../static/graphite/s.js";
import { SquareIconDuoRegular as SquareIconDuoRegularJelly, SquareIconFillRegular as SquareIconFillRegularJelly, SquareIconRegular as SquareIconRegularJelly } from "../static/jelly/s.js";
import { SquareIconSolid as SquareIconSolidMosaic } from "../static/mosaic/s.js";
import { SquareIconDuoSolid as SquareIconDuoSolidNotdog, SquareIconSolid as SquareIconSolidNotdog } from "../static/notdog/s.js";
import { SquareIconRegular as SquareIconRegularPixel } from "../static/pixel/s.js";
import { SquareIconLight as SquareIconLightSharp, SquareIconRegular as SquareIconRegularSharp, SquareIconSolid as SquareIconSolidSharp, SquareIconThin as SquareIconThinSharp } from "../static/sharp/s.js";
import { SquareIconLight as SquareIconLightSharpDuotone, SquareIconRegular as SquareIconRegularSharpDuotone, SquareIconThin as SquareIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SquareIconDuoRegular as SquareIconDuoRegularSlab, SquareIconPressDuoRegular as SquareIconPressDuoRegularSlab, SquareIconPressRegular as SquareIconPressRegularSlab, SquareIconRegular as SquareIconRegularSlab } from "../static/slab/s.js";
import { SquareIconLight as SquareIconLightThumbprint } from "../static/thumbprint/s.js";
import { SquareIconDuoSemibold as SquareIconDuoSemiboldUtility, SquareIconFillSemibold as SquareIconFillSemiboldUtility, SquareIconSemibold as SquareIconSemiboldUtility } from "../static/utility/s.js";
import { SquareIconSolid as SquareIconSolidVellum } from "../static/vellum/s.js";
import { SquareIconSemibold as SquareIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": SquareIconRegularChisel,
  },
  "classic": {
    "light": SquareIconLightClassic,
    "regular": SquareIconRegularClassic,
    "solid": SquareIconSolidClassic,
    "thin": SquareIconThinClassic,
  },
  "duotone": {
    "light": SquareIconLightDuotone,
    "regular": SquareIconRegularDuotone,
    "thin": SquareIconThinDuotone,
  },
  "etch": {
    "solid": SquareIconSolidEtch,
  },
  "graphite": {
    "thin": SquareIconThinGraphite,
  },
  "jelly": {
    "duo-regular": SquareIconDuoRegularJelly,
    "fill-regular": SquareIconFillRegularJelly,
    "regular": SquareIconRegularJelly,
  },
  "mosaic": {
    "solid": SquareIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": SquareIconDuoSolidNotdog,
    "solid": SquareIconSolidNotdog,
  },
  "pixel": {
    "regular": SquareIconRegularPixel,
  },
  "sharp": {
    "light": SquareIconLightSharp,
    "regular": SquareIconRegularSharp,
    "solid": SquareIconSolidSharp,
    "thin": SquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareIconLightSharpDuotone,
    "regular": SquareIconRegularSharpDuotone,
    "thin": SquareIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": SquareIconDuoRegularSlab,
    "press-duo-regular": SquareIconPressDuoRegularSlab,
    "press-regular": SquareIconPressRegularSlab,
    "regular": SquareIconRegularSlab,
  },
  "thumbprint": {
    "light": SquareIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": SquareIconDuoSemiboldUtility,
    "fill-semibold": SquareIconFillSemiboldUtility,
    "semibold": SquareIconSemiboldUtility,
  },
  "vellum": {
    "solid": SquareIconSolidVellum,
  },
  "whiteboard": {
    "semibold": SquareIconSemiboldWhiteboard,
  },
};

export const SquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
