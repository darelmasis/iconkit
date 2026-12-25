import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneIconRegular as PhoneIconRegularChisel } from "../static/chisel/p.js";
import { PhoneIconLight as PhoneIconLightClassic, PhoneIconRegular as PhoneIconRegularClassic, PhoneIconSolid as PhoneIconSolidClassic, PhoneIconThin as PhoneIconThinClassic } from "../static/classic/p.js";
import { PhoneIconDefault as PhoneIconDefaultDuotone, PhoneIconLight as PhoneIconLightDuotone, PhoneIconRegular as PhoneIconRegularDuotone, PhoneIconThin as PhoneIconThinDuotone } from "../static/duotone/p.js";
import { PhoneIconSolid as PhoneIconSolidEtch } from "../static/etch/p.js";
import { PhoneIconThin as PhoneIconThinGraphite } from "../static/graphite/p.js";
import { PhoneIconDuoRegular as PhoneIconDuoRegularJelly, PhoneIconFillRegular as PhoneIconFillRegularJelly, PhoneIconRegular as PhoneIconRegularJelly } from "../static/jelly/p.js";
import { PhoneIconSolid as PhoneIconSolidMosaic } from "../static/mosaic/p.js";
import { PhoneIconDuoSolid as PhoneIconDuoSolidNotdog, PhoneIconSolid as PhoneIconSolidNotdog } from "../static/notdog/p.js";
import { PhoneIconRegular as PhoneIconRegularPixel } from "../static/pixel/p.js";
import { PhoneIconLight as PhoneIconLightSharp, PhoneIconRegular as PhoneIconRegularSharp, PhoneIconSolid as PhoneIconSolidSharp, PhoneIconThin as PhoneIconThinSharp } from "../static/sharp/p.js";
import { PhoneIconLight as PhoneIconLightSharpDuotone, PhoneIconRegular as PhoneIconRegularSharpDuotone, PhoneIconSolid as PhoneIconSolidSharpDuotone, PhoneIconThin as PhoneIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PhoneIconDuoRegular as PhoneIconDuoRegularSlab, PhoneIconPressDuoRegular as PhoneIconPressDuoRegularSlab, PhoneIconPressRegular as PhoneIconPressRegularSlab, PhoneIconRegular as PhoneIconRegularSlab } from "../static/slab/p.js";
import { PhoneIconLight as PhoneIconLightThumbprint } from "../static/thumbprint/p.js";
import { PhoneIconDuoSemibold as PhoneIconDuoSemiboldUtility, PhoneIconFillSemibold as PhoneIconFillSemiboldUtility, PhoneIconSemibold as PhoneIconSemiboldUtility } from "../static/utility/p.js";
import { PhoneIconSolid as PhoneIconSolidVellum } from "../static/vellum/p.js";
import { PhoneIconSemibold as PhoneIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": PhoneIconRegularChisel,
  },
  "classic": {
    "light": PhoneIconLightClassic,
    "regular": PhoneIconRegularClassic,
    "solid": PhoneIconSolidClassic,
    "thin": PhoneIconThinClassic,
  },
  "duotone": {
    "default": PhoneIconDefaultDuotone,
    "light": PhoneIconLightDuotone,
    "regular": PhoneIconRegularDuotone,
    "thin": PhoneIconThinDuotone,
  },
  "etch": {
    "solid": PhoneIconSolidEtch,
  },
  "graphite": {
    "thin": PhoneIconThinGraphite,
  },
  "jelly": {
    "duo-regular": PhoneIconDuoRegularJelly,
    "fill-regular": PhoneIconFillRegularJelly,
    "regular": PhoneIconRegularJelly,
  },
  "mosaic": {
    "solid": PhoneIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": PhoneIconDuoSolidNotdog,
    "solid": PhoneIconSolidNotdog,
  },
  "pixel": {
    "regular": PhoneIconRegularPixel,
  },
  "sharp": {
    "light": PhoneIconLightSharp,
    "regular": PhoneIconRegularSharp,
    "solid": PhoneIconSolidSharp,
    "thin": PhoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneIconLightSharpDuotone,
    "regular": PhoneIconRegularSharpDuotone,
    "solid": PhoneIconSolidSharpDuotone,
    "thin": PhoneIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": PhoneIconDuoRegularSlab,
    "press-duo-regular": PhoneIconPressDuoRegularSlab,
    "press-regular": PhoneIconPressRegularSlab,
    "regular": PhoneIconRegularSlab,
  },
  "thumbprint": {
    "light": PhoneIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": PhoneIconDuoSemiboldUtility,
    "fill-semibold": PhoneIconFillSemiboldUtility,
    "semibold": PhoneIconSemiboldUtility,
  },
  "vellum": {
    "solid": PhoneIconSolidVellum,
  },
  "whiteboard": {
    "semibold": PhoneIconSemiboldWhiteboard,
  },
};

export const PhoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
