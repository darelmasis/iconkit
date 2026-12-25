import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { QuoteLeftIconRegular as QuoteLeftIconRegularChisel } from "../static/chisel/q.js";
import { QuoteLeftIconLight as QuoteLeftIconLightClassic, QuoteLeftIconRegular as QuoteLeftIconRegularClassic, QuoteLeftIconSolid as QuoteLeftIconSolidClassic, QuoteLeftIconThin as QuoteLeftIconThinClassic } from "../static/classic/q.js";
import { QuoteLeftIconDefault as QuoteLeftIconDefaultDuotone, QuoteLeftIconLight as QuoteLeftIconLightDuotone, QuoteLeftIconRegular as QuoteLeftIconRegularDuotone, QuoteLeftIconThin as QuoteLeftIconThinDuotone } from "../static/duotone/q.js";
import { QuoteLeftIconSolid as QuoteLeftIconSolidEtch } from "../static/etch/q.js";
import { QuoteLeftIconThin as QuoteLeftIconThinGraphite } from "../static/graphite/q.js";
import { QuoteLeftIconDuoRegular as QuoteLeftIconDuoRegularJelly, QuoteLeftIconFillRegular as QuoteLeftIconFillRegularJelly, QuoteLeftIconRegular as QuoteLeftIconRegularJelly } from "../static/jelly/q.js";
import { QuoteLeftIconSolid as QuoteLeftIconSolidMosaic } from "../static/mosaic/q.js";
import { QuoteLeftIconDuoSolid as QuoteLeftIconDuoSolidNotdog, QuoteLeftIconSolid as QuoteLeftIconSolidNotdog } from "../static/notdog/q.js";
import { QuoteLeftIconRegular as QuoteLeftIconRegularPixel } from "../static/pixel/q.js";
import { QuoteLeftIconLight as QuoteLeftIconLightSharp, QuoteLeftIconRegular as QuoteLeftIconRegularSharp, QuoteLeftIconSolid as QuoteLeftIconSolidSharp, QuoteLeftIconThin as QuoteLeftIconThinSharp } from "../static/sharp/q.js";
import { QuoteLeftIconLight as QuoteLeftIconLightSharpDuotone, QuoteLeftIconRegular as QuoteLeftIconRegularSharpDuotone, QuoteLeftIconSolid as QuoteLeftIconSolidSharpDuotone, QuoteLeftIconThin as QuoteLeftIconThinSharpDuotone } from "../static/sharp-duotone/q.js";
import { QuoteLeftIconDuoRegular as QuoteLeftIconDuoRegularSlab, QuoteLeftIconPressDuoRegular as QuoteLeftIconPressDuoRegularSlab, QuoteLeftIconPressRegular as QuoteLeftIconPressRegularSlab, QuoteLeftIconRegular as QuoteLeftIconRegularSlab } from "../static/slab/q.js";
import { QuoteLeftIconLight as QuoteLeftIconLightThumbprint } from "../static/thumbprint/q.js";
import { QuoteLeftIconSolid as QuoteLeftIconSolidVellum } from "../static/vellum/q.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": QuoteLeftIconRegularChisel,
  },
  "classic": {
    "light": QuoteLeftIconLightClassic,
    "regular": QuoteLeftIconRegularClassic,
    "solid": QuoteLeftIconSolidClassic,
    "thin": QuoteLeftIconThinClassic,
  },
  "duotone": {
    "default": QuoteLeftIconDefaultDuotone,
    "light": QuoteLeftIconLightDuotone,
    "regular": QuoteLeftIconRegularDuotone,
    "thin": QuoteLeftIconThinDuotone,
  },
  "etch": {
    "solid": QuoteLeftIconSolidEtch,
  },
  "graphite": {
    "thin": QuoteLeftIconThinGraphite,
  },
  "jelly": {
    "duo-regular": QuoteLeftIconDuoRegularJelly,
    "fill-regular": QuoteLeftIconFillRegularJelly,
    "regular": QuoteLeftIconRegularJelly,
  },
  "mosaic": {
    "solid": QuoteLeftIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": QuoteLeftIconDuoSolidNotdog,
    "solid": QuoteLeftIconSolidNotdog,
  },
  "pixel": {
    "regular": QuoteLeftIconRegularPixel,
  },
  "sharp": {
    "light": QuoteLeftIconLightSharp,
    "regular": QuoteLeftIconRegularSharp,
    "solid": QuoteLeftIconSolidSharp,
    "thin": QuoteLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": QuoteLeftIconLightSharpDuotone,
    "regular": QuoteLeftIconRegularSharpDuotone,
    "solid": QuoteLeftIconSolidSharpDuotone,
    "thin": QuoteLeftIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": QuoteLeftIconDuoRegularSlab,
    "press-duo-regular": QuoteLeftIconPressDuoRegularSlab,
    "press-regular": QuoteLeftIconPressRegularSlab,
    "regular": QuoteLeftIconRegularSlab,
  },
  "thumbprint": {
    "light": QuoteLeftIconLightThumbprint,
  },
  "vellum": {
    "solid": QuoteLeftIconSolidVellum,
  },
};

export const QuoteLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
