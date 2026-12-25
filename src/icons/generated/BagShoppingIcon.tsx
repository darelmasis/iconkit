import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BagShoppingIconRegular as BagShoppingIconRegularChisel } from "../static/chisel/b.js";
import { BagShoppingIconLight as BagShoppingIconLightClassic, BagShoppingIconRegular as BagShoppingIconRegularClassic, BagShoppingIconSolid as BagShoppingIconSolidClassic, BagShoppingIconThin as BagShoppingIconThinClassic } from "../static/classic/b.js";
import { BagShoppingIconDefault as BagShoppingIconDefaultDuotone, BagShoppingIconLight as BagShoppingIconLightDuotone, BagShoppingIconRegular as BagShoppingIconRegularDuotone, BagShoppingIconThin as BagShoppingIconThinDuotone } from "../static/duotone/b.js";
import { BagShoppingIconSolid as BagShoppingIconSolidEtch } from "../static/etch/b.js";
import { BagShoppingIconThin as BagShoppingIconThinGraphite } from "../static/graphite/b.js";
import { BagShoppingIconDuoRegular as BagShoppingIconDuoRegularJelly, BagShoppingIconFillRegular as BagShoppingIconFillRegularJelly, BagShoppingIconRegular as BagShoppingIconRegularJelly } from "../static/jelly/b.js";
import { BagShoppingIconSolid as BagShoppingIconSolidMosaic } from "../static/mosaic/b.js";
import { BagShoppingIconDuoSolid as BagShoppingIconDuoSolidNotdog, BagShoppingIconSolid as BagShoppingIconSolidNotdog } from "../static/notdog/b.js";
import { BagShoppingIconRegular as BagShoppingIconRegularPixel } from "../static/pixel/b.js";
import { BagShoppingIconLight as BagShoppingIconLightSharp, BagShoppingIconRegular as BagShoppingIconRegularSharp, BagShoppingIconSolid as BagShoppingIconSolidSharp, BagShoppingIconThin as BagShoppingIconThinSharp } from "../static/sharp/b.js";
import { BagShoppingIconLight as BagShoppingIconLightSharpDuotone, BagShoppingIconRegular as BagShoppingIconRegularSharpDuotone, BagShoppingIconSolid as BagShoppingIconSolidSharpDuotone, BagShoppingIconThin as BagShoppingIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BagShoppingIconDuoRegular as BagShoppingIconDuoRegularSlab, BagShoppingIconPressDuoRegular as BagShoppingIconPressDuoRegularSlab, BagShoppingIconPressRegular as BagShoppingIconPressRegularSlab, BagShoppingIconRegular as BagShoppingIconRegularSlab } from "../static/slab/b.js";
import { BagShoppingIconLight as BagShoppingIconLightThumbprint } from "../static/thumbprint/b.js";
import { BagShoppingIconDuoSemibold as BagShoppingIconDuoSemiboldUtility, BagShoppingIconFillSemibold as BagShoppingIconFillSemiboldUtility, BagShoppingIconSemibold as BagShoppingIconSemiboldUtility } from "../static/utility/b.js";
import { BagShoppingIconSolid as BagShoppingIconSolidVellum } from "../static/vellum/b.js";
import { BagShoppingIconSemibold as BagShoppingIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BagShoppingIconRegularChisel,
  },
  "classic": {
    "light": BagShoppingIconLightClassic,
    "regular": BagShoppingIconRegularClassic,
    "solid": BagShoppingIconSolidClassic,
    "thin": BagShoppingIconThinClassic,
  },
  "duotone": {
    "default": BagShoppingIconDefaultDuotone,
    "light": BagShoppingIconLightDuotone,
    "regular": BagShoppingIconRegularDuotone,
    "thin": BagShoppingIconThinDuotone,
  },
  "etch": {
    "solid": BagShoppingIconSolidEtch,
  },
  "graphite": {
    "thin": BagShoppingIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BagShoppingIconDuoRegularJelly,
    "fill-regular": BagShoppingIconFillRegularJelly,
    "regular": BagShoppingIconRegularJelly,
  },
  "mosaic": {
    "solid": BagShoppingIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BagShoppingIconDuoSolidNotdog,
    "solid": BagShoppingIconSolidNotdog,
  },
  "pixel": {
    "regular": BagShoppingIconRegularPixel,
  },
  "sharp": {
    "light": BagShoppingIconLightSharp,
    "regular": BagShoppingIconRegularSharp,
    "solid": BagShoppingIconSolidSharp,
    "thin": BagShoppingIconThinSharp,
  },
  "sharp-duotone": {
    "light": BagShoppingIconLightSharpDuotone,
    "regular": BagShoppingIconRegularSharpDuotone,
    "solid": BagShoppingIconSolidSharpDuotone,
    "thin": BagShoppingIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BagShoppingIconDuoRegularSlab,
    "press-duo-regular": BagShoppingIconPressDuoRegularSlab,
    "press-regular": BagShoppingIconPressRegularSlab,
    "regular": BagShoppingIconRegularSlab,
  },
  "thumbprint": {
    "light": BagShoppingIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BagShoppingIconDuoSemiboldUtility,
    "fill-semibold": BagShoppingIconFillSemiboldUtility,
    "semibold": BagShoppingIconSemiboldUtility,
  },
  "vellum": {
    "solid": BagShoppingIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BagShoppingIconSemiboldWhiteboard,
  },
};

export const BagShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
