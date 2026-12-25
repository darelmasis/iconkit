import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EnvelopeIconRegular as EnvelopeIconRegularChisel } from "../static/chisel/e.js";
import { EnvelopeIconLight as EnvelopeIconLightClassic, EnvelopeIconRegular as EnvelopeIconRegularClassic, EnvelopeIconSolid as EnvelopeIconSolidClassic, EnvelopeIconThin as EnvelopeIconThinClassic } from "../static/classic/e.js";
import { EnvelopeIconDefault as EnvelopeIconDefaultDuotone, EnvelopeIconLight as EnvelopeIconLightDuotone, EnvelopeIconRegular as EnvelopeIconRegularDuotone, EnvelopeIconThin as EnvelopeIconThinDuotone } from "../static/duotone/e.js";
import { EnvelopeIconSolid as EnvelopeIconSolidEtch } from "../static/etch/e.js";
import { EnvelopeIconThin as EnvelopeIconThinGraphite } from "../static/graphite/e.js";
import { EnvelopeIconDuoRegular as EnvelopeIconDuoRegularJelly, EnvelopeIconFillRegular as EnvelopeIconFillRegularJelly, EnvelopeIconRegular as EnvelopeIconRegularJelly } from "../static/jelly/e.js";
import { EnvelopeIconSolid as EnvelopeIconSolidMosaic } from "../static/mosaic/e.js";
import { EnvelopeIconDuoSolid as EnvelopeIconDuoSolidNotdog, EnvelopeIconSolid as EnvelopeIconSolidNotdog } from "../static/notdog/e.js";
import { EnvelopeIconRegular as EnvelopeIconRegularPixel } from "../static/pixel/e.js";
import { EnvelopeIconLight as EnvelopeIconLightSharp, EnvelopeIconRegular as EnvelopeIconRegularSharp, EnvelopeIconSolid as EnvelopeIconSolidSharp, EnvelopeIconThin as EnvelopeIconThinSharp } from "../static/sharp/e.js";
import { EnvelopeIconLight as EnvelopeIconLightSharpDuotone, EnvelopeIconRegular as EnvelopeIconRegularSharpDuotone, EnvelopeIconSolid as EnvelopeIconSolidSharpDuotone, EnvelopeIconThin as EnvelopeIconThinSharpDuotone } from "../static/sharp-duotone/e.js";
import { EnvelopeIconDuoRegular as EnvelopeIconDuoRegularSlab, EnvelopeIconPressDuoRegular as EnvelopeIconPressDuoRegularSlab, EnvelopeIconPressRegular as EnvelopeIconPressRegularSlab, EnvelopeIconRegular as EnvelopeIconRegularSlab } from "../static/slab/e.js";
import { EnvelopeIconLight as EnvelopeIconLightThumbprint } from "../static/thumbprint/e.js";
import { EnvelopeIconDuoSemibold as EnvelopeIconDuoSemiboldUtility, EnvelopeIconFillSemibold as EnvelopeIconFillSemiboldUtility, EnvelopeIconSemibold as EnvelopeIconSemiboldUtility } from "../static/utility/e.js";
import { EnvelopeIconSolid as EnvelopeIconSolidVellum } from "../static/vellum/e.js";
import { EnvelopeIconSemibold as EnvelopeIconSemiboldWhiteboard } from "../static/whiteboard/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": EnvelopeIconRegularChisel,
  },
  "classic": {
    "light": EnvelopeIconLightClassic,
    "regular": EnvelopeIconRegularClassic,
    "solid": EnvelopeIconSolidClassic,
    "thin": EnvelopeIconThinClassic,
  },
  "duotone": {
    "default": EnvelopeIconDefaultDuotone,
    "light": EnvelopeIconLightDuotone,
    "regular": EnvelopeIconRegularDuotone,
    "thin": EnvelopeIconThinDuotone,
  },
  "etch": {
    "solid": EnvelopeIconSolidEtch,
  },
  "graphite": {
    "thin": EnvelopeIconThinGraphite,
  },
  "jelly": {
    "duo-regular": EnvelopeIconDuoRegularJelly,
    "fill-regular": EnvelopeIconFillRegularJelly,
    "regular": EnvelopeIconRegularJelly,
  },
  "mosaic": {
    "solid": EnvelopeIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": EnvelopeIconDuoSolidNotdog,
    "solid": EnvelopeIconSolidNotdog,
  },
  "pixel": {
    "regular": EnvelopeIconRegularPixel,
  },
  "sharp": {
    "light": EnvelopeIconLightSharp,
    "regular": EnvelopeIconRegularSharp,
    "solid": EnvelopeIconSolidSharp,
    "thin": EnvelopeIconThinSharp,
  },
  "sharp-duotone": {
    "light": EnvelopeIconLightSharpDuotone,
    "regular": EnvelopeIconRegularSharpDuotone,
    "solid": EnvelopeIconSolidSharpDuotone,
    "thin": EnvelopeIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": EnvelopeIconDuoRegularSlab,
    "press-duo-regular": EnvelopeIconPressDuoRegularSlab,
    "press-regular": EnvelopeIconPressRegularSlab,
    "regular": EnvelopeIconRegularSlab,
  },
  "thumbprint": {
    "light": EnvelopeIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": EnvelopeIconDuoSemiboldUtility,
    "fill-semibold": EnvelopeIconFillSemiboldUtility,
    "semibold": EnvelopeIconSemiboldUtility,
  },
  "vellum": {
    "solid": EnvelopeIconSolidVellum,
  },
  "whiteboard": {
    "semibold": EnvelopeIconSemiboldWhiteboard,
  },
};

export const EnvelopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
