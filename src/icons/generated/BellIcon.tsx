import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BellIconRegular as BellIconRegularChisel } from "../static/chisel/b.js";
import { BellIconLight as BellIconLightClassic, BellIconRegular as BellIconRegularClassic, BellIconSolid as BellIconSolidClassic, BellIconThin as BellIconThinClassic } from "../static/classic/b.js";
import { BellIconDefault as BellIconDefaultDuotone, BellIconLight as BellIconLightDuotone, BellIconRegular as BellIconRegularDuotone, BellIconThin as BellIconThinDuotone } from "../static/duotone/b.js";
import { BellIconSolid as BellIconSolidEtch } from "../static/etch/b.js";
import { BellIconThin as BellIconThinGraphite } from "../static/graphite/b.js";
import { BellIconDuoRegular as BellIconDuoRegularJelly, BellIconFillRegular as BellIconFillRegularJelly, BellIconRegular as BellIconRegularJelly } from "../static/jelly/b.js";
import { BellIconSolid as BellIconSolidMosaic } from "../static/mosaic/b.js";
import { BellIconDuoSolid as BellIconDuoSolidNotdog, BellIconSolid as BellIconSolidNotdog } from "../static/notdog/b.js";
import { BellIconRegular as BellIconRegularPixel } from "../static/pixel/b.js";
import { BellIconLight as BellIconLightSharp, BellIconRegular as BellIconRegularSharp, BellIconSolid as BellIconSolidSharp, BellIconThin as BellIconThinSharp } from "../static/sharp/b.js";
import { BellIconLight as BellIconLightSharpDuotone, BellIconRegular as BellIconRegularSharpDuotone, BellIconSolid as BellIconSolidSharpDuotone, BellIconThin as BellIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BellIconDuoRegular as BellIconDuoRegularSlab, BellIconPressDuoRegular as BellIconPressDuoRegularSlab, BellIconPressRegular as BellIconPressRegularSlab, BellIconRegular as BellIconRegularSlab } from "../static/slab/b.js";
import { BellIconLight as BellIconLightThumbprint } from "../static/thumbprint/b.js";
import { BellIconDuoSemibold as BellIconDuoSemiboldUtility, BellIconFillSemibold as BellIconFillSemiboldUtility, BellIconSemibold as BellIconSemiboldUtility } from "../static/utility/b.js";
import { BellIconSolid as BellIconSolidVellum } from "../static/vellum/b.js";
import { BellIconSemibold as BellIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BellIconRegularChisel,
  },
  "classic": {
    "light": BellIconLightClassic,
    "regular": BellIconRegularClassic,
    "solid": BellIconSolidClassic,
    "thin": BellIconThinClassic,
  },
  "duotone": {
    "default": BellIconDefaultDuotone,
    "light": BellIconLightDuotone,
    "regular": BellIconRegularDuotone,
    "thin": BellIconThinDuotone,
  },
  "etch": {
    "solid": BellIconSolidEtch,
  },
  "graphite": {
    "thin": BellIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BellIconDuoRegularJelly,
    "fill-regular": BellIconFillRegularJelly,
    "regular": BellIconRegularJelly,
  },
  "mosaic": {
    "solid": BellIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BellIconDuoSolidNotdog,
    "solid": BellIconSolidNotdog,
  },
  "pixel": {
    "regular": BellIconRegularPixel,
  },
  "sharp": {
    "light": BellIconLightSharp,
    "regular": BellIconRegularSharp,
    "solid": BellIconSolidSharp,
    "thin": BellIconThinSharp,
  },
  "sharp-duotone": {
    "light": BellIconLightSharpDuotone,
    "regular": BellIconRegularSharpDuotone,
    "solid": BellIconSolidSharpDuotone,
    "thin": BellIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BellIconDuoRegularSlab,
    "press-duo-regular": BellIconPressDuoRegularSlab,
    "press-regular": BellIconPressRegularSlab,
    "regular": BellIconRegularSlab,
  },
  "thumbprint": {
    "light": BellIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BellIconDuoSemiboldUtility,
    "fill-semibold": BellIconFillSemiboldUtility,
    "semibold": BellIconSemiboldUtility,
  },
  "vellum": {
    "solid": BellIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BellIconSemiboldWhiteboard,
  },
};

export const BellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
