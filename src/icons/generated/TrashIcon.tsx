import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashIconRegular as TrashIconRegularChisel } from "../static/chisel/t.js";
import { TrashIconLight as TrashIconLightClassic, TrashIconRegular as TrashIconRegularClassic, TrashIconSolid as TrashIconSolidClassic, TrashIconThin as TrashIconThinClassic } from "../static/classic/t.js";
import { TrashIconDefault as TrashIconDefaultDuotone, TrashIconLight as TrashIconLightDuotone, TrashIconRegular as TrashIconRegularDuotone, TrashIconThin as TrashIconThinDuotone } from "../static/duotone/t.js";
import { TrashIconSolid as TrashIconSolidEtch } from "../static/etch/t.js";
import { TrashIconThin as TrashIconThinGraphite } from "../static/graphite/t.js";
import { TrashIconDuoRegular as TrashIconDuoRegularJelly, TrashIconFillRegular as TrashIconFillRegularJelly, TrashIconRegular as TrashIconRegularJelly } from "../static/jelly/t.js";
import { TrashIconSolid as TrashIconSolidMosaic } from "../static/mosaic/t.js";
import { TrashIconDuoSolid as TrashIconDuoSolidNotdog, TrashIconSolid as TrashIconSolidNotdog } from "../static/notdog/t.js";
import { TrashIconRegular as TrashIconRegularPixel } from "../static/pixel/t.js";
import { TrashIconLight as TrashIconLightSharp, TrashIconRegular as TrashIconRegularSharp, TrashIconSolid as TrashIconSolidSharp, TrashIconThin as TrashIconThinSharp } from "../static/sharp/t.js";
import { TrashIconLight as TrashIconLightSharpDuotone, TrashIconRegular as TrashIconRegularSharpDuotone, TrashIconSolid as TrashIconSolidSharpDuotone, TrashIconThin as TrashIconThinSharpDuotone } from "../static/sharp-duotone/t.js";
import { TrashIconDuoRegular as TrashIconDuoRegularSlab, TrashIconPressDuoRegular as TrashIconPressDuoRegularSlab, TrashIconPressRegular as TrashIconPressRegularSlab, TrashIconRegular as TrashIconRegularSlab } from "../static/slab/t.js";
import { TrashIconLight as TrashIconLightThumbprint } from "../static/thumbprint/t.js";
import { TrashIconDuoSemibold as TrashIconDuoSemiboldUtility, TrashIconFillSemibold as TrashIconFillSemiboldUtility, TrashIconSemibold as TrashIconSemiboldUtility } from "../static/utility/t.js";
import { TrashIconSolid as TrashIconSolidVellum } from "../static/vellum/t.js";
import { TrashIconSemibold as TrashIconSemiboldWhiteboard } from "../static/whiteboard/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": TrashIconRegularChisel,
  },
  "classic": {
    "light": TrashIconLightClassic,
    "regular": TrashIconRegularClassic,
    "solid": TrashIconSolidClassic,
    "thin": TrashIconThinClassic,
  },
  "duotone": {
    "default": TrashIconDefaultDuotone,
    "light": TrashIconLightDuotone,
    "regular": TrashIconRegularDuotone,
    "thin": TrashIconThinDuotone,
  },
  "etch": {
    "solid": TrashIconSolidEtch,
  },
  "graphite": {
    "thin": TrashIconThinGraphite,
  },
  "jelly": {
    "duo-regular": TrashIconDuoRegularJelly,
    "fill-regular": TrashIconFillRegularJelly,
    "regular": TrashIconRegularJelly,
  },
  "mosaic": {
    "solid": TrashIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": TrashIconDuoSolidNotdog,
    "solid": TrashIconSolidNotdog,
  },
  "pixel": {
    "regular": TrashIconRegularPixel,
  },
  "sharp": {
    "light": TrashIconLightSharp,
    "regular": TrashIconRegularSharp,
    "solid": TrashIconSolidSharp,
    "thin": TrashIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashIconLightSharpDuotone,
    "regular": TrashIconRegularSharpDuotone,
    "solid": TrashIconSolidSharpDuotone,
    "thin": TrashIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": TrashIconDuoRegularSlab,
    "press-duo-regular": TrashIconPressDuoRegularSlab,
    "press-regular": TrashIconPressRegularSlab,
    "regular": TrashIconRegularSlab,
  },
  "thumbprint": {
    "light": TrashIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": TrashIconDuoSemiboldUtility,
    "fill-semibold": TrashIconFillSemiboldUtility,
    "semibold": TrashIconSemiboldUtility,
  },
  "vellum": {
    "solid": TrashIconSolidVellum,
  },
  "whiteboard": {
    "semibold": TrashIconSemiboldWhiteboard,
  },
};

export const TrashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
