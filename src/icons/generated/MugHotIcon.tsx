import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MugHotIconRegular as MugHotIconRegularChisel } from "../static/chisel/m.js";
import { MugHotIconLight as MugHotIconLightClassic, MugHotIconRegular as MugHotIconRegularClassic, MugHotIconSolid as MugHotIconSolidClassic, MugHotIconThin as MugHotIconThinClassic } from "../static/classic/m.js";
import { MugHotIconDefault as MugHotIconDefaultDuotone, MugHotIconLight as MugHotIconLightDuotone, MugHotIconRegular as MugHotIconRegularDuotone, MugHotIconThin as MugHotIconThinDuotone } from "../static/duotone/m.js";
import { MugHotIconSolid as MugHotIconSolidEtch } from "../static/etch/m.js";
import { MugHotIconThin as MugHotIconThinGraphite } from "../static/graphite/m.js";
import { MugHotIconDuoRegular as MugHotIconDuoRegularJelly, MugHotIconFillRegular as MugHotIconFillRegularJelly, MugHotIconRegular as MugHotIconRegularJelly } from "../static/jelly/m.js";
import { MugHotIconSolid as MugHotIconSolidMosaic } from "../static/mosaic/m.js";
import { MugHotIconDuoSolid as MugHotIconDuoSolidNotdog, MugHotIconSolid as MugHotIconSolidNotdog } from "../static/notdog/m.js";
import { MugHotIconRegular as MugHotIconRegularPixel } from "../static/pixel/m.js";
import { MugHotIconLight as MugHotIconLightSharp, MugHotIconRegular as MugHotIconRegularSharp, MugHotIconSolid as MugHotIconSolidSharp, MugHotIconThin as MugHotIconThinSharp } from "../static/sharp/m.js";
import { MugHotIconLight as MugHotIconLightSharpDuotone, MugHotIconRegular as MugHotIconRegularSharpDuotone, MugHotIconSolid as MugHotIconSolidSharpDuotone, MugHotIconThin as MugHotIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MugHotIconDuoRegular as MugHotIconDuoRegularSlab, MugHotIconPressDuoRegular as MugHotIconPressDuoRegularSlab, MugHotIconPressRegular as MugHotIconPressRegularSlab, MugHotIconRegular as MugHotIconRegularSlab } from "../static/slab/m.js";
import { MugHotIconLight as MugHotIconLightThumbprint } from "../static/thumbprint/m.js";
import { MugHotIconDuoSemibold as MugHotIconDuoSemiboldUtility, MugHotIconFillSemibold as MugHotIconFillSemiboldUtility, MugHotIconSemibold as MugHotIconSemiboldUtility } from "../static/utility/m.js";
import { MugHotIconSolid as MugHotIconSolidVellum } from "../static/vellum/m.js";
import { MugHotIconSemibold as MugHotIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": MugHotIconRegularChisel,
  },
  "classic": {
    "light": MugHotIconLightClassic,
    "regular": MugHotIconRegularClassic,
    "solid": MugHotIconSolidClassic,
    "thin": MugHotIconThinClassic,
  },
  "duotone": {
    "default": MugHotIconDefaultDuotone,
    "light": MugHotIconLightDuotone,
    "regular": MugHotIconRegularDuotone,
    "thin": MugHotIconThinDuotone,
  },
  "etch": {
    "solid": MugHotIconSolidEtch,
  },
  "graphite": {
    "thin": MugHotIconThinGraphite,
  },
  "jelly": {
    "duo-regular": MugHotIconDuoRegularJelly,
    "fill-regular": MugHotIconFillRegularJelly,
    "regular": MugHotIconRegularJelly,
  },
  "mosaic": {
    "solid": MugHotIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": MugHotIconDuoSolidNotdog,
    "solid": MugHotIconSolidNotdog,
  },
  "pixel": {
    "regular": MugHotIconRegularPixel,
  },
  "sharp": {
    "light": MugHotIconLightSharp,
    "regular": MugHotIconRegularSharp,
    "solid": MugHotIconSolidSharp,
    "thin": MugHotIconThinSharp,
  },
  "sharp-duotone": {
    "light": MugHotIconLightSharpDuotone,
    "regular": MugHotIconRegularSharpDuotone,
    "solid": MugHotIconSolidSharpDuotone,
    "thin": MugHotIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": MugHotIconDuoRegularSlab,
    "press-duo-regular": MugHotIconPressDuoRegularSlab,
    "press-regular": MugHotIconPressRegularSlab,
    "regular": MugHotIconRegularSlab,
  },
  "thumbprint": {
    "light": MugHotIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": MugHotIconDuoSemiboldUtility,
    "fill-semibold": MugHotIconFillSemiboldUtility,
    "semibold": MugHotIconSemiboldUtility,
  },
  "vellum": {
    "solid": MugHotIconSolidVellum,
  },
  "whiteboard": {
    "semibold": MugHotIconSemiboldWhiteboard,
  },
};

export const MugHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
