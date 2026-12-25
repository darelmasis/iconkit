import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MinusIconRegular as MinusIconRegularChisel } from "../static/chisel/m.js";
import { MinusIconLight as MinusIconLightClassic, MinusIconRegular as MinusIconRegularClassic, MinusIconSolid as MinusIconSolidClassic, MinusIconThin as MinusIconThinClassic } from "../static/classic/m.js";
import { MinusIconLight as MinusIconLightDuotone, MinusIconRegular as MinusIconRegularDuotone, MinusIconThin as MinusIconThinDuotone } from "../static/duotone/m.js";
import { MinusIconSolid as MinusIconSolidEtch } from "../static/etch/m.js";
import { MinusIconThin as MinusIconThinGraphite } from "../static/graphite/m.js";
import { MinusIconDuoRegular as MinusIconDuoRegularJelly, MinusIconFillRegular as MinusIconFillRegularJelly, MinusIconRegular as MinusIconRegularJelly } from "../static/jelly/m.js";
import { MinusIconSolid as MinusIconSolidMosaic } from "../static/mosaic/m.js";
import { MinusIconDuoSolid as MinusIconDuoSolidNotdog, MinusIconSolid as MinusIconSolidNotdog } from "../static/notdog/m.js";
import { MinusIconRegular as MinusIconRegularPixel } from "../static/pixel/m.js";
import { MinusIconLight as MinusIconLightSharp, MinusIconRegular as MinusIconRegularSharp, MinusIconSolid as MinusIconSolidSharp, MinusIconThin as MinusIconThinSharp } from "../static/sharp/m.js";
import { MinusIconLight as MinusIconLightSharpDuotone, MinusIconRegular as MinusIconRegularSharpDuotone, MinusIconThin as MinusIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MinusIconDuoRegular as MinusIconDuoRegularSlab, MinusIconPressDuoRegular as MinusIconPressDuoRegularSlab, MinusIconPressRegular as MinusIconPressRegularSlab, MinusIconRegular as MinusIconRegularSlab } from "../static/slab/m.js";
import { MinusIconLight as MinusIconLightThumbprint } from "../static/thumbprint/m.js";
import { MinusIconDuoSemibold as MinusIconDuoSemiboldUtility, MinusIconFillSemibold as MinusIconFillSemiboldUtility, MinusIconSemibold as MinusIconSemiboldUtility } from "../static/utility/m.js";
import { MinusIconSolid as MinusIconSolidVellum } from "../static/vellum/m.js";
import { MinusIconSemibold as MinusIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": MinusIconRegularChisel,
  },
  "classic": {
    "light": MinusIconLightClassic,
    "regular": MinusIconRegularClassic,
    "solid": MinusIconSolidClassic,
    "thin": MinusIconThinClassic,
  },
  "duotone": {
    "light": MinusIconLightDuotone,
    "regular": MinusIconRegularDuotone,
    "thin": MinusIconThinDuotone,
  },
  "etch": {
    "solid": MinusIconSolidEtch,
  },
  "graphite": {
    "thin": MinusIconThinGraphite,
  },
  "jelly": {
    "duo-regular": MinusIconDuoRegularJelly,
    "fill-regular": MinusIconFillRegularJelly,
    "regular": MinusIconRegularJelly,
  },
  "mosaic": {
    "solid": MinusIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": MinusIconDuoSolidNotdog,
    "solid": MinusIconSolidNotdog,
  },
  "pixel": {
    "regular": MinusIconRegularPixel,
  },
  "sharp": {
    "light": MinusIconLightSharp,
    "regular": MinusIconRegularSharp,
    "solid": MinusIconSolidSharp,
    "thin": MinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": MinusIconLightSharpDuotone,
    "regular": MinusIconRegularSharpDuotone,
    "thin": MinusIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": MinusIconDuoRegularSlab,
    "press-duo-regular": MinusIconPressDuoRegularSlab,
    "press-regular": MinusIconPressRegularSlab,
    "regular": MinusIconRegularSlab,
  },
  "thumbprint": {
    "light": MinusIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": MinusIconDuoSemiboldUtility,
    "fill-semibold": MinusIconFillSemiboldUtility,
    "semibold": MinusIconSemiboldUtility,
  },
  "vellum": {
    "solid": MinusIconSolidVellum,
  },
  "whiteboard": {
    "semibold": MinusIconSemiboldWhiteboard,
  },
};

export const MinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
