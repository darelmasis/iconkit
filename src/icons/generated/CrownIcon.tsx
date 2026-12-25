import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CrownIconRegular as CrownIconRegularChisel } from "../static/chisel/c.js";
import { CrownIconLight as CrownIconLightClassic, CrownIconRegular as CrownIconRegularClassic, CrownIconSolid as CrownIconSolidClassic, CrownIconThin as CrownIconThinClassic } from "../static/classic/c.js";
import { CrownIconDefault as CrownIconDefaultDuotone, CrownIconLight as CrownIconLightDuotone, CrownIconRegular as CrownIconRegularDuotone, CrownIconThin as CrownIconThinDuotone } from "../static/duotone/c.js";
import { CrownIconSolid as CrownIconSolidEtch } from "../static/etch/c.js";
import { CrownIconThin as CrownIconThinGraphite } from "../static/graphite/c.js";
import { CrownIconDuoRegular as CrownIconDuoRegularJelly, CrownIconFillRegular as CrownIconFillRegularJelly, CrownIconRegular as CrownIconRegularJelly } from "../static/jelly/c.js";
import { CrownIconSolid as CrownIconSolidMosaic } from "../static/mosaic/c.js";
import { CrownIconDuoSolid as CrownIconDuoSolidNotdog, CrownIconSolid as CrownIconSolidNotdog } from "../static/notdog/c.js";
import { CrownIconRegular as CrownIconRegularPixel } from "../static/pixel/c.js";
import { CrownIconLight as CrownIconLightSharp, CrownIconRegular as CrownIconRegularSharp, CrownIconSolid as CrownIconSolidSharp, CrownIconThin as CrownIconThinSharp } from "../static/sharp/c.js";
import { CrownIconLight as CrownIconLightSharpDuotone, CrownIconRegular as CrownIconRegularSharpDuotone, CrownIconSolid as CrownIconSolidSharpDuotone, CrownIconThin as CrownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CrownIconDuoRegular as CrownIconDuoRegularSlab, CrownIconPressDuoRegular as CrownIconPressDuoRegularSlab, CrownIconPressRegular as CrownIconPressRegularSlab, CrownIconRegular as CrownIconRegularSlab } from "../static/slab/c.js";
import { CrownIconLight as CrownIconLightThumbprint } from "../static/thumbprint/c.js";
import { CrownIconDuoSemibold as CrownIconDuoSemiboldUtility, CrownIconFillSemibold as CrownIconFillSemiboldUtility, CrownIconSemibold as CrownIconSemiboldUtility } from "../static/utility/c.js";
import { CrownIconSolid as CrownIconSolidVellum } from "../static/vellum/c.js";
import { CrownIconSemibold as CrownIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CrownIconRegularChisel,
  },
  "classic": {
    "light": CrownIconLightClassic,
    "regular": CrownIconRegularClassic,
    "solid": CrownIconSolidClassic,
    "thin": CrownIconThinClassic,
  },
  "duotone": {
    "default": CrownIconDefaultDuotone,
    "light": CrownIconLightDuotone,
    "regular": CrownIconRegularDuotone,
    "thin": CrownIconThinDuotone,
  },
  "etch": {
    "solid": CrownIconSolidEtch,
  },
  "graphite": {
    "thin": CrownIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CrownIconDuoRegularJelly,
    "fill-regular": CrownIconFillRegularJelly,
    "regular": CrownIconRegularJelly,
  },
  "mosaic": {
    "solid": CrownIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CrownIconDuoSolidNotdog,
    "solid": CrownIconSolidNotdog,
  },
  "pixel": {
    "regular": CrownIconRegularPixel,
  },
  "sharp": {
    "light": CrownIconLightSharp,
    "regular": CrownIconRegularSharp,
    "solid": CrownIconSolidSharp,
    "thin": CrownIconThinSharp,
  },
  "sharp-duotone": {
    "light": CrownIconLightSharpDuotone,
    "regular": CrownIconRegularSharpDuotone,
    "solid": CrownIconSolidSharpDuotone,
    "thin": CrownIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CrownIconDuoRegularSlab,
    "press-duo-regular": CrownIconPressDuoRegularSlab,
    "press-regular": CrownIconPressRegularSlab,
    "regular": CrownIconRegularSlab,
  },
  "thumbprint": {
    "light": CrownIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CrownIconDuoSemiboldUtility,
    "fill-semibold": CrownIconFillSemiboldUtility,
    "semibold": CrownIconSemiboldUtility,
  },
  "vellum": {
    "solid": CrownIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CrownIconSemiboldWhiteboard,
  },
};

export const CrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
