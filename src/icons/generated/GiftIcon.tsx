import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GiftIconRegular as GiftIconRegularChisel } from "../static/chisel/g.js";
import { GiftIconLight as GiftIconLightClassic, GiftIconRegular as GiftIconRegularClassic, GiftIconSolid as GiftIconSolidClassic, GiftIconThin as GiftIconThinClassic } from "../static/classic/g.js";
import { GiftIconDefault as GiftIconDefaultDuotone, GiftIconLight as GiftIconLightDuotone, GiftIconRegular as GiftIconRegularDuotone, GiftIconThin as GiftIconThinDuotone } from "../static/duotone/g.js";
import { GiftIconSolid as GiftIconSolidEtch } from "../static/etch/g.js";
import { GiftIconThin as GiftIconThinGraphite } from "../static/graphite/g.js";
import { GiftIconDuoRegular as GiftIconDuoRegularJelly, GiftIconFillRegular as GiftIconFillRegularJelly, GiftIconRegular as GiftIconRegularJelly } from "../static/jelly/g.js";
import { GiftIconSolid as GiftIconSolidMosaic } from "../static/mosaic/g.js";
import { GiftIconDuoSolid as GiftIconDuoSolidNotdog, GiftIconSolid as GiftIconSolidNotdog } from "../static/notdog/g.js";
import { GiftIconRegular as GiftIconRegularPixel } from "../static/pixel/g.js";
import { GiftIconLight as GiftIconLightSharp, GiftIconRegular as GiftIconRegularSharp, GiftIconSolid as GiftIconSolidSharp, GiftIconThin as GiftIconThinSharp } from "../static/sharp/g.js";
import { GiftIconLight as GiftIconLightSharpDuotone, GiftIconRegular as GiftIconRegularSharpDuotone, GiftIconSolid as GiftIconSolidSharpDuotone, GiftIconThin as GiftIconThinSharpDuotone } from "../static/sharp-duotone/g.js";
import { GiftIconDuoRegular as GiftIconDuoRegularSlab, GiftIconPressDuoRegular as GiftIconPressDuoRegularSlab, GiftIconPressRegular as GiftIconPressRegularSlab, GiftIconRegular as GiftIconRegularSlab } from "../static/slab/g.js";
import { GiftIconLight as GiftIconLightThumbprint } from "../static/thumbprint/g.js";
import { GiftIconDuoSemibold as GiftIconDuoSemiboldUtility, GiftIconFillSemibold as GiftIconFillSemiboldUtility, GiftIconSemibold as GiftIconSemiboldUtility } from "../static/utility/g.js";
import { GiftIconSolid as GiftIconSolidVellum } from "../static/vellum/g.js";
import { GiftIconSemibold as GiftIconSemiboldWhiteboard } from "../static/whiteboard/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": GiftIconRegularChisel,
  },
  "classic": {
    "light": GiftIconLightClassic,
    "regular": GiftIconRegularClassic,
    "solid": GiftIconSolidClassic,
    "thin": GiftIconThinClassic,
  },
  "duotone": {
    "default": GiftIconDefaultDuotone,
    "light": GiftIconLightDuotone,
    "regular": GiftIconRegularDuotone,
    "thin": GiftIconThinDuotone,
  },
  "etch": {
    "solid": GiftIconSolidEtch,
  },
  "graphite": {
    "thin": GiftIconThinGraphite,
  },
  "jelly": {
    "duo-regular": GiftIconDuoRegularJelly,
    "fill-regular": GiftIconFillRegularJelly,
    "regular": GiftIconRegularJelly,
  },
  "mosaic": {
    "solid": GiftIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": GiftIconDuoSolidNotdog,
    "solid": GiftIconSolidNotdog,
  },
  "pixel": {
    "regular": GiftIconRegularPixel,
  },
  "sharp": {
    "light": GiftIconLightSharp,
    "regular": GiftIconRegularSharp,
    "solid": GiftIconSolidSharp,
    "thin": GiftIconThinSharp,
  },
  "sharp-duotone": {
    "light": GiftIconLightSharpDuotone,
    "regular": GiftIconRegularSharpDuotone,
    "solid": GiftIconSolidSharpDuotone,
    "thin": GiftIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": GiftIconDuoRegularSlab,
    "press-duo-regular": GiftIconPressDuoRegularSlab,
    "press-regular": GiftIconPressRegularSlab,
    "regular": GiftIconRegularSlab,
  },
  "thumbprint": {
    "light": GiftIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": GiftIconDuoSemiboldUtility,
    "fill-semibold": GiftIconFillSemiboldUtility,
    "semibold": GiftIconSemiboldUtility,
  },
  "vellum": {
    "solid": GiftIconSolidVellum,
  },
  "whiteboard": {
    "semibold": GiftIconSemiboldWhiteboard,
  },
};

export const GiftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
