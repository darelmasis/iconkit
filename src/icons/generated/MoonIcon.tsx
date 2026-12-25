import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoonIconRegular as MoonIconRegularChisel } from "../static/chisel/m.js";
import { MoonIconLight as MoonIconLightClassic, MoonIconRegular as MoonIconRegularClassic, MoonIconSolid as MoonIconSolidClassic, MoonIconThin as MoonIconThinClassic } from "../static/classic/m.js";
import { MoonIconLight as MoonIconLightDuotone, MoonIconRegular as MoonIconRegularDuotone, MoonIconThin as MoonIconThinDuotone } from "../static/duotone/m.js";
import { MoonIconSolid as MoonIconSolidEtch } from "../static/etch/m.js";
import { MoonIconThin as MoonIconThinGraphite } from "../static/graphite/m.js";
import { MoonIconDuoRegular as MoonIconDuoRegularJelly, MoonIconFillRegular as MoonIconFillRegularJelly, MoonIconRegular as MoonIconRegularJelly } from "../static/jelly/m.js";
import { MoonIconSolid as MoonIconSolidMosaic } from "../static/mosaic/m.js";
import { MoonIconDuoSolid as MoonIconDuoSolidNotdog, MoonIconSolid as MoonIconSolidNotdog } from "../static/notdog/m.js";
import { MoonIconRegular as MoonIconRegularPixel } from "../static/pixel/m.js";
import { MoonIconLight as MoonIconLightSharp, MoonIconRegular as MoonIconRegularSharp, MoonIconSolid as MoonIconSolidSharp, MoonIconThin as MoonIconThinSharp } from "../static/sharp/m.js";
import { MoonIconLight as MoonIconLightSharpDuotone, MoonIconRegular as MoonIconRegularSharpDuotone, MoonIconThin as MoonIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MoonIconDuoRegular as MoonIconDuoRegularSlab, MoonIconPressDuoRegular as MoonIconPressDuoRegularSlab, MoonIconPressRegular as MoonIconPressRegularSlab, MoonIconRegular as MoonIconRegularSlab } from "../static/slab/m.js";
import { MoonIconLight as MoonIconLightThumbprint } from "../static/thumbprint/m.js";
import { MoonIconDuoSemibold as MoonIconDuoSemiboldUtility, MoonIconFillSemibold as MoonIconFillSemiboldUtility, MoonIconSemibold as MoonIconSemiboldUtility } from "../static/utility/m.js";
import { MoonIconSolid as MoonIconSolidVellum } from "../static/vellum/m.js";
import { MoonIconSemibold as MoonIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": MoonIconRegularChisel,
  },
  "classic": {
    "light": MoonIconLightClassic,
    "regular": MoonIconRegularClassic,
    "solid": MoonIconSolidClassic,
    "thin": MoonIconThinClassic,
  },
  "duotone": {
    "light": MoonIconLightDuotone,
    "regular": MoonIconRegularDuotone,
    "thin": MoonIconThinDuotone,
  },
  "etch": {
    "solid": MoonIconSolidEtch,
  },
  "graphite": {
    "thin": MoonIconThinGraphite,
  },
  "jelly": {
    "duo-regular": MoonIconDuoRegularJelly,
    "fill-regular": MoonIconFillRegularJelly,
    "regular": MoonIconRegularJelly,
  },
  "mosaic": {
    "solid": MoonIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": MoonIconDuoSolidNotdog,
    "solid": MoonIconSolidNotdog,
  },
  "pixel": {
    "regular": MoonIconRegularPixel,
  },
  "sharp": {
    "light": MoonIconLightSharp,
    "regular": MoonIconRegularSharp,
    "solid": MoonIconSolidSharp,
    "thin": MoonIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoonIconLightSharpDuotone,
    "regular": MoonIconRegularSharpDuotone,
    "thin": MoonIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": MoonIconDuoRegularSlab,
    "press-duo-regular": MoonIconPressDuoRegularSlab,
    "press-regular": MoonIconPressRegularSlab,
    "regular": MoonIconRegularSlab,
  },
  "thumbprint": {
    "light": MoonIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": MoonIconDuoSemiboldUtility,
    "fill-semibold": MoonIconFillSemiboldUtility,
    "semibold": MoonIconSemiboldUtility,
  },
  "vellum": {
    "solid": MoonIconSolidVellum,
  },
  "whiteboard": {
    "semibold": MoonIconSemiboldWhiteboard,
  },
};

export const MoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
