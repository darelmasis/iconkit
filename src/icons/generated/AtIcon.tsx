import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AtIconRegular as AtIconRegularChisel } from "../static/chisel/a.js";
import { AtIconLight as AtIconLightClassic, AtIconRegular as AtIconRegularClassic, AtIconSolid as AtIconSolidClassic, AtIconThin as AtIconThinClassic } from "../static/classic/a.js";
import { AtIconLight as AtIconLightDuotone, AtIconRegular as AtIconRegularDuotone, AtIconThin as AtIconThinDuotone } from "../static/duotone/a.js";
import { AtIconSolid as AtIconSolidEtch } from "../static/etch/a.js";
import { AtIconThin as AtIconThinGraphite } from "../static/graphite/a.js";
import { AtIconDuoRegular as AtIconDuoRegularJelly, AtIconFillRegular as AtIconFillRegularJelly, AtIconRegular as AtIconRegularJelly } from "../static/jelly/a.js";
import { AtIconSolid as AtIconSolidMosaic } from "../static/mosaic/a.js";
import { AtIconDuoSolid as AtIconDuoSolidNotdog, AtIconSolid as AtIconSolidNotdog } from "../static/notdog/a.js";
import { AtIconRegular as AtIconRegularPixel } from "../static/pixel/a.js";
import { AtIconLight as AtIconLightSharp, AtIconRegular as AtIconRegularSharp, AtIconSolid as AtIconSolidSharp, AtIconThin as AtIconThinSharp } from "../static/sharp/a.js";
import { AtIconLight as AtIconLightSharpDuotone, AtIconRegular as AtIconRegularSharpDuotone, AtIconThin as AtIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AtIconDuoRegular as AtIconDuoRegularSlab, AtIconPressDuoRegular as AtIconPressDuoRegularSlab, AtIconPressRegular as AtIconPressRegularSlab, AtIconRegular as AtIconRegularSlab } from "../static/slab/a.js";
import { AtIconLight as AtIconLightThumbprint } from "../static/thumbprint/a.js";
import { AtIconDuoSemibold as AtIconDuoSemiboldUtility, AtIconFillSemibold as AtIconFillSemiboldUtility, AtIconSemibold as AtIconSemiboldUtility } from "../static/utility/a.js";
import { AtIconSolid as AtIconSolidVellum } from "../static/vellum/a.js";
import { AtIconSemibold as AtIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": AtIconRegularChisel,
  },
  "classic": {
    "light": AtIconLightClassic,
    "regular": AtIconRegularClassic,
    "solid": AtIconSolidClassic,
    "thin": AtIconThinClassic,
  },
  "duotone": {
    "light": AtIconLightDuotone,
    "regular": AtIconRegularDuotone,
    "thin": AtIconThinDuotone,
  },
  "etch": {
    "solid": AtIconSolidEtch,
  },
  "graphite": {
    "thin": AtIconThinGraphite,
  },
  "jelly": {
    "duo-regular": AtIconDuoRegularJelly,
    "fill-regular": AtIconFillRegularJelly,
    "regular": AtIconRegularJelly,
  },
  "mosaic": {
    "solid": AtIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": AtIconDuoSolidNotdog,
    "solid": AtIconSolidNotdog,
  },
  "pixel": {
    "regular": AtIconRegularPixel,
  },
  "sharp": {
    "light": AtIconLightSharp,
    "regular": AtIconRegularSharp,
    "solid": AtIconSolidSharp,
    "thin": AtIconThinSharp,
  },
  "sharp-duotone": {
    "light": AtIconLightSharpDuotone,
    "regular": AtIconRegularSharpDuotone,
    "thin": AtIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": AtIconDuoRegularSlab,
    "press-duo-regular": AtIconPressDuoRegularSlab,
    "press-regular": AtIconPressRegularSlab,
    "regular": AtIconRegularSlab,
  },
  "thumbprint": {
    "light": AtIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": AtIconDuoSemiboldUtility,
    "fill-semibold": AtIconFillSemiboldUtility,
    "semibold": AtIconSemiboldUtility,
  },
  "vellum": {
    "solid": AtIconSolidVellum,
  },
  "whiteboard": {
    "semibold": AtIconSemiboldWhiteboard,
  },
};

export const AtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
