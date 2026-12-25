import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BedIconRegular as BedIconRegularChisel } from "../static/chisel/b.js";
import { BedIconLight as BedIconLightClassic, BedIconRegular as BedIconRegularClassic, BedIconSolid as BedIconSolidClassic, BedIconThin as BedIconThinClassic } from "../static/classic/b.js";
import { BedIconDefault as BedIconDefaultDuotone, BedIconLight as BedIconLightDuotone, BedIconRegular as BedIconRegularDuotone, BedIconThin as BedIconThinDuotone } from "../static/duotone/b.js";
import { BedIconSolid as BedIconSolidEtch } from "../static/etch/b.js";
import { BedIconThin as BedIconThinGraphite } from "../static/graphite/b.js";
import { BedIconDuoRegular as BedIconDuoRegularJelly, BedIconFillRegular as BedIconFillRegularJelly, BedIconRegular as BedIconRegularJelly } from "../static/jelly/b.js";
import { BedIconSolid as BedIconSolidMosaic } from "../static/mosaic/b.js";
import { BedIconDuoSolid as BedIconDuoSolidNotdog, BedIconSolid as BedIconSolidNotdog } from "../static/notdog/b.js";
import { BedIconRegular as BedIconRegularPixel } from "../static/pixel/b.js";
import { BedIconLight as BedIconLightSharp, BedIconRegular as BedIconRegularSharp, BedIconSolid as BedIconSolidSharp, BedIconThin as BedIconThinSharp } from "../static/sharp/b.js";
import { BedIconLight as BedIconLightSharpDuotone, BedIconRegular as BedIconRegularSharpDuotone, BedIconSolid as BedIconSolidSharpDuotone, BedIconThin as BedIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BedIconDuoRegular as BedIconDuoRegularSlab, BedIconPressDuoRegular as BedIconPressDuoRegularSlab, BedIconPressRegular as BedIconPressRegularSlab, BedIconRegular as BedIconRegularSlab } from "../static/slab/b.js";
import { BedIconLight as BedIconLightThumbprint } from "../static/thumbprint/b.js";
import { BedIconDuoSemibold as BedIconDuoSemiboldUtility, BedIconFillSemibold as BedIconFillSemiboldUtility, BedIconSemibold as BedIconSemiboldUtility } from "../static/utility/b.js";
import { BedIconSolid as BedIconSolidVellum } from "../static/vellum/b.js";
import { BedIconSemibold as BedIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BedIconRegularChisel,
  },
  "classic": {
    "light": BedIconLightClassic,
    "regular": BedIconRegularClassic,
    "solid": BedIconSolidClassic,
    "thin": BedIconThinClassic,
  },
  "duotone": {
    "default": BedIconDefaultDuotone,
    "light": BedIconLightDuotone,
    "regular": BedIconRegularDuotone,
    "thin": BedIconThinDuotone,
  },
  "etch": {
    "solid": BedIconSolidEtch,
  },
  "graphite": {
    "thin": BedIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BedIconDuoRegularJelly,
    "fill-regular": BedIconFillRegularJelly,
    "regular": BedIconRegularJelly,
  },
  "mosaic": {
    "solid": BedIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BedIconDuoSolidNotdog,
    "solid": BedIconSolidNotdog,
  },
  "pixel": {
    "regular": BedIconRegularPixel,
  },
  "sharp": {
    "light": BedIconLightSharp,
    "regular": BedIconRegularSharp,
    "solid": BedIconSolidSharp,
    "thin": BedIconThinSharp,
  },
  "sharp-duotone": {
    "light": BedIconLightSharpDuotone,
    "regular": BedIconRegularSharpDuotone,
    "solid": BedIconSolidSharpDuotone,
    "thin": BedIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BedIconDuoRegularSlab,
    "press-duo-regular": BedIconPressDuoRegularSlab,
    "press-regular": BedIconPressRegularSlab,
    "regular": BedIconRegularSlab,
  },
  "thumbprint": {
    "light": BedIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BedIconDuoSemiboldUtility,
    "fill-semibold": BedIconFillSemiboldUtility,
    "semibold": BedIconSemiboldUtility,
  },
  "vellum": {
    "solid": BedIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BedIconSemiboldWhiteboard,
  },
};

export const BedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
