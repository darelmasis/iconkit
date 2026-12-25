import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LaptopIconRegular as LaptopIconRegularChisel } from "../static/chisel/l.js";
import { LaptopIconLight as LaptopIconLightClassic, LaptopIconRegular as LaptopIconRegularClassic, LaptopIconSolid as LaptopIconSolidClassic, LaptopIconThin as LaptopIconThinClassic } from "../static/classic/l.js";
import { LaptopIconDefault as LaptopIconDefaultDuotone, LaptopIconLight as LaptopIconLightDuotone, LaptopIconRegular as LaptopIconRegularDuotone, LaptopIconThin as LaptopIconThinDuotone } from "../static/duotone/l.js";
import { LaptopIconSolid as LaptopIconSolidEtch } from "../static/etch/l.js";
import { LaptopIconThin as LaptopIconThinGraphite } from "../static/graphite/l.js";
import { LaptopIconDuoRegular as LaptopIconDuoRegularJelly, LaptopIconFillRegular as LaptopIconFillRegularJelly, LaptopIconRegular as LaptopIconRegularJelly } from "../static/jelly/l.js";
import { LaptopIconSolid as LaptopIconSolidMosaic } from "../static/mosaic/l.js";
import { LaptopIconDuoSolid as LaptopIconDuoSolidNotdog, LaptopIconSolid as LaptopIconSolidNotdog } from "../static/notdog/l.js";
import { LaptopIconRegular as LaptopIconRegularPixel } from "../static/pixel/l.js";
import { LaptopIconLight as LaptopIconLightSharp, LaptopIconRegular as LaptopIconRegularSharp, LaptopIconSolid as LaptopIconSolidSharp, LaptopIconThin as LaptopIconThinSharp } from "../static/sharp/l.js";
import { LaptopIconLight as LaptopIconLightSharpDuotone, LaptopIconRegular as LaptopIconRegularSharpDuotone, LaptopIconSolid as LaptopIconSolidSharpDuotone, LaptopIconThin as LaptopIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LaptopIconDuoRegular as LaptopIconDuoRegularSlab, LaptopIconPressDuoRegular as LaptopIconPressDuoRegularSlab, LaptopIconPressRegular as LaptopIconPressRegularSlab, LaptopIconRegular as LaptopIconRegularSlab } from "../static/slab/l.js";
import { LaptopIconLight as LaptopIconLightThumbprint } from "../static/thumbprint/l.js";
import { LaptopIconDuoSemibold as LaptopIconDuoSemiboldUtility, LaptopIconFillSemibold as LaptopIconFillSemiboldUtility, LaptopIconSemibold as LaptopIconSemiboldUtility } from "../static/utility/l.js";
import { LaptopIconSolid as LaptopIconSolidVellum } from "../static/vellum/l.js";
import { LaptopIconSemibold as LaptopIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": LaptopIconRegularChisel,
  },
  "classic": {
    "light": LaptopIconLightClassic,
    "regular": LaptopIconRegularClassic,
    "solid": LaptopIconSolidClassic,
    "thin": LaptopIconThinClassic,
  },
  "duotone": {
    "default": LaptopIconDefaultDuotone,
    "light": LaptopIconLightDuotone,
    "regular": LaptopIconRegularDuotone,
    "thin": LaptopIconThinDuotone,
  },
  "etch": {
    "solid": LaptopIconSolidEtch,
  },
  "graphite": {
    "thin": LaptopIconThinGraphite,
  },
  "jelly": {
    "duo-regular": LaptopIconDuoRegularJelly,
    "fill-regular": LaptopIconFillRegularJelly,
    "regular": LaptopIconRegularJelly,
  },
  "mosaic": {
    "solid": LaptopIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": LaptopIconDuoSolidNotdog,
    "solid": LaptopIconSolidNotdog,
  },
  "pixel": {
    "regular": LaptopIconRegularPixel,
  },
  "sharp": {
    "light": LaptopIconLightSharp,
    "regular": LaptopIconRegularSharp,
    "solid": LaptopIconSolidSharp,
    "thin": LaptopIconThinSharp,
  },
  "sharp-duotone": {
    "light": LaptopIconLightSharpDuotone,
    "regular": LaptopIconRegularSharpDuotone,
    "solid": LaptopIconSolidSharpDuotone,
    "thin": LaptopIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": LaptopIconDuoRegularSlab,
    "press-duo-regular": LaptopIconPressDuoRegularSlab,
    "press-regular": LaptopIconPressRegularSlab,
    "regular": LaptopIconRegularSlab,
  },
  "thumbprint": {
    "light": LaptopIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": LaptopIconDuoSemiboldUtility,
    "fill-semibold": LaptopIconFillSemiboldUtility,
    "semibold": LaptopIconSemiboldUtility,
  },
  "vellum": {
    "solid": LaptopIconSolidVellum,
  },
  "whiteboard": {
    "semibold": LaptopIconSemiboldWhiteboard,
  },
};

export const LaptopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
