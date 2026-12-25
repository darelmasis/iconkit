import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CreditCardIconRegular as CreditCardIconRegularChisel } from "../static/chisel/c.js";
import { CreditCardIconLight as CreditCardIconLightClassic, CreditCardIconRegular as CreditCardIconRegularClassic, CreditCardIconSolid as CreditCardIconSolidClassic, CreditCardIconThin as CreditCardIconThinClassic } from "../static/classic/c.js";
import { CreditCardIconDefault as CreditCardIconDefaultDuotone, CreditCardIconLight as CreditCardIconLightDuotone, CreditCardIconRegular as CreditCardIconRegularDuotone, CreditCardIconThin as CreditCardIconThinDuotone } from "../static/duotone/c.js";
import { CreditCardIconSolid as CreditCardIconSolidEtch } from "../static/etch/c.js";
import { CreditCardIconThin as CreditCardIconThinGraphite } from "../static/graphite/c.js";
import { CreditCardIconDuoRegular as CreditCardIconDuoRegularJelly, CreditCardIconFillRegular as CreditCardIconFillRegularJelly, CreditCardIconRegular as CreditCardIconRegularJelly } from "../static/jelly/c.js";
import { CreditCardIconSolid as CreditCardIconSolidMosaic } from "../static/mosaic/c.js";
import { CreditCardIconDuoSolid as CreditCardIconDuoSolidNotdog, CreditCardIconSolid as CreditCardIconSolidNotdog } from "../static/notdog/c.js";
import { CreditCardIconRegular as CreditCardIconRegularPixel } from "../static/pixel/c.js";
import { CreditCardIconLight as CreditCardIconLightSharp, CreditCardIconRegular as CreditCardIconRegularSharp, CreditCardIconSolid as CreditCardIconSolidSharp, CreditCardIconThin as CreditCardIconThinSharp } from "../static/sharp/c.js";
import { CreditCardIconLight as CreditCardIconLightSharpDuotone, CreditCardIconRegular as CreditCardIconRegularSharpDuotone, CreditCardIconSolid as CreditCardIconSolidSharpDuotone, CreditCardIconThin as CreditCardIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CreditCardIconDuoRegular as CreditCardIconDuoRegularSlab, CreditCardIconPressDuoRegular as CreditCardIconPressDuoRegularSlab, CreditCardIconPressRegular as CreditCardIconPressRegularSlab, CreditCardIconRegular as CreditCardIconRegularSlab } from "../static/slab/c.js";
import { CreditCardIconLight as CreditCardIconLightThumbprint } from "../static/thumbprint/c.js";
import { CreditCardIconDuoSemibold as CreditCardIconDuoSemiboldUtility, CreditCardIconFillSemibold as CreditCardIconFillSemiboldUtility, CreditCardIconSemibold as CreditCardIconSemiboldUtility } from "../static/utility/c.js";
import { CreditCardIconSolid as CreditCardIconSolidVellum } from "../static/vellum/c.js";
import { CreditCardIconSemibold as CreditCardIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CreditCardIconRegularChisel,
  },
  "classic": {
    "light": CreditCardIconLightClassic,
    "regular": CreditCardIconRegularClassic,
    "solid": CreditCardIconSolidClassic,
    "thin": CreditCardIconThinClassic,
  },
  "duotone": {
    "default": CreditCardIconDefaultDuotone,
    "light": CreditCardIconLightDuotone,
    "regular": CreditCardIconRegularDuotone,
    "thin": CreditCardIconThinDuotone,
  },
  "etch": {
    "solid": CreditCardIconSolidEtch,
  },
  "graphite": {
    "thin": CreditCardIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CreditCardIconDuoRegularJelly,
    "fill-regular": CreditCardIconFillRegularJelly,
    "regular": CreditCardIconRegularJelly,
  },
  "mosaic": {
    "solid": CreditCardIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CreditCardIconDuoSolidNotdog,
    "solid": CreditCardIconSolidNotdog,
  },
  "pixel": {
    "regular": CreditCardIconRegularPixel,
  },
  "sharp": {
    "light": CreditCardIconLightSharp,
    "regular": CreditCardIconRegularSharp,
    "solid": CreditCardIconSolidSharp,
    "thin": CreditCardIconThinSharp,
  },
  "sharp-duotone": {
    "light": CreditCardIconLightSharpDuotone,
    "regular": CreditCardIconRegularSharpDuotone,
    "solid": CreditCardIconSolidSharpDuotone,
    "thin": CreditCardIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CreditCardIconDuoRegularSlab,
    "press-duo-regular": CreditCardIconPressDuoRegularSlab,
    "press-regular": CreditCardIconPressRegularSlab,
    "regular": CreditCardIconRegularSlab,
  },
  "thumbprint": {
    "light": CreditCardIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CreditCardIconDuoSemiboldUtility,
    "fill-semibold": CreditCardIconFillSemiboldUtility,
    "semibold": CreditCardIconSemiboldUtility,
  },
  "vellum": {
    "solid": CreditCardIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CreditCardIconSemiboldWhiteboard,
  },
};

export const CreditCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
