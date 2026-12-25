import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ExclamationTriangleIconRegular as ExclamationTriangleIconRegularChisel } from "../static/chisel/e.js";
import { ExclamationTriangleIconLight as ExclamationTriangleIconLightClassic, ExclamationTriangleIconRegular as ExclamationTriangleIconRegularClassic, ExclamationTriangleIconSolid as ExclamationTriangleIconSolidClassic, ExclamationTriangleIconThin as ExclamationTriangleIconThinClassic } from "../static/classic/e.js";
import { ExclamationTriangleIconDefault as ExclamationTriangleIconDefaultDuotone, ExclamationTriangleIconLight as ExclamationTriangleIconLightDuotone, ExclamationTriangleIconRegular as ExclamationTriangleIconRegularDuotone, ExclamationTriangleIconThin as ExclamationTriangleIconThinDuotone } from "../static/duotone/e.js";
import { ExclamationTriangleIconSolid as ExclamationTriangleIconSolidEtch } from "../static/etch/e.js";
import { ExclamationTriangleIconThin as ExclamationTriangleIconThinGraphite } from "../static/graphite/e.js";
import { ExclamationTriangleIconDuoRegular as ExclamationTriangleIconDuoRegularJelly, ExclamationTriangleIconFillRegular as ExclamationTriangleIconFillRegularJelly, ExclamationTriangleIconRegular as ExclamationTriangleIconRegularJelly } from "../static/jelly/e.js";
import { ExclamationTriangleIconSolid as ExclamationTriangleIconSolidMosaic } from "../static/mosaic/e.js";
import { ExclamationTriangleIconDuoSolid as ExclamationTriangleIconDuoSolidNotdog, ExclamationTriangleIconSolid as ExclamationTriangleIconSolidNotdog } from "../static/notdog/e.js";
import { ExclamationTriangleIconRegular as ExclamationTriangleIconRegularPixel } from "../static/pixel/e.js";
import { ExclamationTriangleIconLight as ExclamationTriangleIconLightSharp, ExclamationTriangleIconRegular as ExclamationTriangleIconRegularSharp, ExclamationTriangleIconSolid as ExclamationTriangleIconSolidSharp, ExclamationTriangleIconThin as ExclamationTriangleIconThinSharp } from "../static/sharp/e.js";
import { ExclamationTriangleIconLight as ExclamationTriangleIconLightSharpDuotone, ExclamationTriangleIconRegular as ExclamationTriangleIconRegularSharpDuotone, ExclamationTriangleIconSolid as ExclamationTriangleIconSolidSharpDuotone, ExclamationTriangleIconThin as ExclamationTriangleIconThinSharpDuotone } from "../static/sharp-duotone/e.js";
import { ExclamationTriangleIconDuoRegular as ExclamationTriangleIconDuoRegularSlab, ExclamationTriangleIconPressDuoRegular as ExclamationTriangleIconPressDuoRegularSlab, ExclamationTriangleIconPressRegular as ExclamationTriangleIconPressRegularSlab, ExclamationTriangleIconRegular as ExclamationTriangleIconRegularSlab } from "../static/slab/e.js";
import { ExclamationTriangleIconLight as ExclamationTriangleIconLightThumbprint } from "../static/thumbprint/e.js";
import { ExclamationTriangleIconSolid as ExclamationTriangleIconSolidVellum } from "../static/vellum/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ExclamationTriangleIconRegularChisel,
  },
  "classic": {
    "light": ExclamationTriangleIconLightClassic,
    "regular": ExclamationTriangleIconRegularClassic,
    "solid": ExclamationTriangleIconSolidClassic,
    "thin": ExclamationTriangleIconThinClassic,
  },
  "duotone": {
    "default": ExclamationTriangleIconDefaultDuotone,
    "light": ExclamationTriangleIconLightDuotone,
    "regular": ExclamationTriangleIconRegularDuotone,
    "thin": ExclamationTriangleIconThinDuotone,
  },
  "etch": {
    "solid": ExclamationTriangleIconSolidEtch,
  },
  "graphite": {
    "thin": ExclamationTriangleIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ExclamationTriangleIconDuoRegularJelly,
    "fill-regular": ExclamationTriangleIconFillRegularJelly,
    "regular": ExclamationTriangleIconRegularJelly,
  },
  "mosaic": {
    "solid": ExclamationTriangleIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ExclamationTriangleIconDuoSolidNotdog,
    "solid": ExclamationTriangleIconSolidNotdog,
  },
  "pixel": {
    "regular": ExclamationTriangleIconRegularPixel,
  },
  "sharp": {
    "light": ExclamationTriangleIconLightSharp,
    "regular": ExclamationTriangleIconRegularSharp,
    "solid": ExclamationTriangleIconSolidSharp,
    "thin": ExclamationTriangleIconThinSharp,
  },
  "sharp-duotone": {
    "light": ExclamationTriangleIconLightSharpDuotone,
    "regular": ExclamationTriangleIconRegularSharpDuotone,
    "solid": ExclamationTriangleIconSolidSharpDuotone,
    "thin": ExclamationTriangleIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ExclamationTriangleIconDuoRegularSlab,
    "press-duo-regular": ExclamationTriangleIconPressDuoRegularSlab,
    "press-regular": ExclamationTriangleIconPressRegularSlab,
    "regular": ExclamationTriangleIconRegularSlab,
  },
  "thumbprint": {
    "light": ExclamationTriangleIconLightThumbprint,
  },
  "vellum": {
    "solid": ExclamationTriangleIconSolidVellum,
  },
};

export const ExclamationTriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
