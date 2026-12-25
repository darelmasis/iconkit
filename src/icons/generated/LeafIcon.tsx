import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LeafIconRegular as LeafIconRegularChisel } from "../static/chisel/l.js";
import { LeafIconLight as LeafIconLightClassic, LeafIconRegular as LeafIconRegularClassic, LeafIconSolid as LeafIconSolidClassic, LeafIconThin as LeafIconThinClassic } from "../static/classic/l.js";
import { LeafIconDefault as LeafIconDefaultDuotone, LeafIconLight as LeafIconLightDuotone, LeafIconRegular as LeafIconRegularDuotone, LeafIconThin as LeafIconThinDuotone } from "../static/duotone/l.js";
import { LeafIconSolid as LeafIconSolidEtch } from "../static/etch/l.js";
import { LeafIconThin as LeafIconThinGraphite } from "../static/graphite/l.js";
import { LeafIconDuoRegular as LeafIconDuoRegularJelly, LeafIconFillRegular as LeafIconFillRegularJelly, LeafIconRegular as LeafIconRegularJelly } from "../static/jelly/l.js";
import { LeafIconSolid as LeafIconSolidMosaic } from "../static/mosaic/l.js";
import { LeafIconDuoSolid as LeafIconDuoSolidNotdog, LeafIconSolid as LeafIconSolidNotdog } from "../static/notdog/l.js";
import { LeafIconRegular as LeafIconRegularPixel } from "../static/pixel/l.js";
import { LeafIconLight as LeafIconLightSharp, LeafIconRegular as LeafIconRegularSharp, LeafIconSolid as LeafIconSolidSharp, LeafIconThin as LeafIconThinSharp } from "../static/sharp/l.js";
import { LeafIconLight as LeafIconLightSharpDuotone, LeafIconRegular as LeafIconRegularSharpDuotone, LeafIconSolid as LeafIconSolidSharpDuotone, LeafIconThin as LeafIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LeafIconDuoRegular as LeafIconDuoRegularSlab, LeafIconPressDuoRegular as LeafIconPressDuoRegularSlab, LeafIconPressRegular as LeafIconPressRegularSlab, LeafIconRegular as LeafIconRegularSlab } from "../static/slab/l.js";
import { LeafIconLight as LeafIconLightThumbprint } from "../static/thumbprint/l.js";
import { LeafIconDuoSemibold as LeafIconDuoSemiboldUtility, LeafIconFillSemibold as LeafIconFillSemiboldUtility, LeafIconSemibold as LeafIconSemiboldUtility } from "../static/utility/l.js";
import { LeafIconSolid as LeafIconSolidVellum } from "../static/vellum/l.js";
import { LeafIconSemibold as LeafIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": LeafIconRegularChisel,
  },
  "classic": {
    "light": LeafIconLightClassic,
    "regular": LeafIconRegularClassic,
    "solid": LeafIconSolidClassic,
    "thin": LeafIconThinClassic,
  },
  "duotone": {
    "default": LeafIconDefaultDuotone,
    "light": LeafIconLightDuotone,
    "regular": LeafIconRegularDuotone,
    "thin": LeafIconThinDuotone,
  },
  "etch": {
    "solid": LeafIconSolidEtch,
  },
  "graphite": {
    "thin": LeafIconThinGraphite,
  },
  "jelly": {
    "duo-regular": LeafIconDuoRegularJelly,
    "fill-regular": LeafIconFillRegularJelly,
    "regular": LeafIconRegularJelly,
  },
  "mosaic": {
    "solid": LeafIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": LeafIconDuoSolidNotdog,
    "solid": LeafIconSolidNotdog,
  },
  "pixel": {
    "regular": LeafIconRegularPixel,
  },
  "sharp": {
    "light": LeafIconLightSharp,
    "regular": LeafIconRegularSharp,
    "solid": LeafIconSolidSharp,
    "thin": LeafIconThinSharp,
  },
  "sharp-duotone": {
    "light": LeafIconLightSharpDuotone,
    "regular": LeafIconRegularSharpDuotone,
    "solid": LeafIconSolidSharpDuotone,
    "thin": LeafIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": LeafIconDuoRegularSlab,
    "press-duo-regular": LeafIconPressDuoRegularSlab,
    "press-regular": LeafIconPressRegularSlab,
    "regular": LeafIconRegularSlab,
  },
  "thumbprint": {
    "light": LeafIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": LeafIconDuoSemiboldUtility,
    "fill-semibold": LeafIconFillSemiboldUtility,
    "semibold": LeafIconSemiboldUtility,
  },
  "vellum": {
    "solid": LeafIconSolidVellum,
  },
  "whiteboard": {
    "semibold": LeafIconSemiboldWhiteboard,
  },
};

export const LeafIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
