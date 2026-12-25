import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartShoppingIconRegular as CartShoppingIconRegularChisel } from "../static/chisel/c.js";
import { CartShoppingIconLight as CartShoppingIconLightClassic, CartShoppingIconRegular as CartShoppingIconRegularClassic, CartShoppingIconSolid as CartShoppingIconSolidClassic, CartShoppingIconThin as CartShoppingIconThinClassic } from "../static/classic/c.js";
import { CartShoppingIconDefault as CartShoppingIconDefaultDuotone, CartShoppingIconLight as CartShoppingIconLightDuotone, CartShoppingIconRegular as CartShoppingIconRegularDuotone, CartShoppingIconThin as CartShoppingIconThinDuotone } from "../static/duotone/c.js";
import { CartShoppingIconSolid as CartShoppingIconSolidEtch } from "../static/etch/c.js";
import { CartShoppingIconThin as CartShoppingIconThinGraphite } from "../static/graphite/c.js";
import { CartShoppingIconDuoRegular as CartShoppingIconDuoRegularJelly, CartShoppingIconFillRegular as CartShoppingIconFillRegularJelly, CartShoppingIconRegular as CartShoppingIconRegularJelly } from "../static/jelly/c.js";
import { CartShoppingIconSolid as CartShoppingIconSolidMosaic } from "../static/mosaic/c.js";
import { CartShoppingIconDuoSolid as CartShoppingIconDuoSolidNotdog, CartShoppingIconSolid as CartShoppingIconSolidNotdog } from "../static/notdog/c.js";
import { CartShoppingIconRegular as CartShoppingIconRegularPixel } from "../static/pixel/c.js";
import { CartShoppingIconLight as CartShoppingIconLightSharp, CartShoppingIconRegular as CartShoppingIconRegularSharp, CartShoppingIconSolid as CartShoppingIconSolidSharp, CartShoppingIconThin as CartShoppingIconThinSharp } from "../static/sharp/c.js";
import { CartShoppingIconLight as CartShoppingIconLightSharpDuotone, CartShoppingIconRegular as CartShoppingIconRegularSharpDuotone, CartShoppingIconSolid as CartShoppingIconSolidSharpDuotone, CartShoppingIconThin as CartShoppingIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CartShoppingIconDuoRegular as CartShoppingIconDuoRegularSlab, CartShoppingIconPressDuoRegular as CartShoppingIconPressDuoRegularSlab, CartShoppingIconPressRegular as CartShoppingIconPressRegularSlab, CartShoppingIconRegular as CartShoppingIconRegularSlab } from "../static/slab/c.js";
import { CartShoppingIconLight as CartShoppingIconLightThumbprint } from "../static/thumbprint/c.js";
import { CartShoppingIconDuoSemibold as CartShoppingIconDuoSemiboldUtility, CartShoppingIconFillSemibold as CartShoppingIconFillSemiboldUtility, CartShoppingIconSemibold as CartShoppingIconSemiboldUtility } from "../static/utility/c.js";
import { CartShoppingIconSolid as CartShoppingIconSolidVellum } from "../static/vellum/c.js";
import { CartShoppingIconSemibold as CartShoppingIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CartShoppingIconRegularChisel,
  },
  "classic": {
    "light": CartShoppingIconLightClassic,
    "regular": CartShoppingIconRegularClassic,
    "solid": CartShoppingIconSolidClassic,
    "thin": CartShoppingIconThinClassic,
  },
  "duotone": {
    "default": CartShoppingIconDefaultDuotone,
    "light": CartShoppingIconLightDuotone,
    "regular": CartShoppingIconRegularDuotone,
    "thin": CartShoppingIconThinDuotone,
  },
  "etch": {
    "solid": CartShoppingIconSolidEtch,
  },
  "graphite": {
    "thin": CartShoppingIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CartShoppingIconDuoRegularJelly,
    "fill-regular": CartShoppingIconFillRegularJelly,
    "regular": CartShoppingIconRegularJelly,
  },
  "mosaic": {
    "solid": CartShoppingIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CartShoppingIconDuoSolidNotdog,
    "solid": CartShoppingIconSolidNotdog,
  },
  "pixel": {
    "regular": CartShoppingIconRegularPixel,
  },
  "sharp": {
    "light": CartShoppingIconLightSharp,
    "regular": CartShoppingIconRegularSharp,
    "solid": CartShoppingIconSolidSharp,
    "thin": CartShoppingIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartShoppingIconLightSharpDuotone,
    "regular": CartShoppingIconRegularSharpDuotone,
    "solid": CartShoppingIconSolidSharpDuotone,
    "thin": CartShoppingIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CartShoppingIconDuoRegularSlab,
    "press-duo-regular": CartShoppingIconPressDuoRegularSlab,
    "press-regular": CartShoppingIconPressRegularSlab,
    "regular": CartShoppingIconRegularSlab,
  },
  "thumbprint": {
    "light": CartShoppingIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CartShoppingIconDuoSemiboldUtility,
    "fill-semibold": CartShoppingIconFillSemiboldUtility,
    "semibold": CartShoppingIconSemiboldUtility,
  },
  "vellum": {
    "solid": CartShoppingIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CartShoppingIconSemiboldWhiteboard,
  },
};

export const CartShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
