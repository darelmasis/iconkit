import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CogIconRegular as CogIconRegularChisel } from "../static/chisel/c.js";
import { CogIconLight as CogIconLightClassic, CogIconRegular as CogIconRegularClassic, CogIconSolid as CogIconSolidClassic, CogIconThin as CogIconThinClassic } from "../static/classic/c.js";
import { CogIconDefault as CogIconDefaultDuotone, CogIconLight as CogIconLightDuotone, CogIconRegular as CogIconRegularDuotone, CogIconThin as CogIconThinDuotone } from "../static/duotone/c.js";
import { CogIconSolid as CogIconSolidEtch } from "../static/etch/c.js";
import { CogIconThin as CogIconThinGraphite } from "../static/graphite/c.js";
import { CogIconDuoRegular as CogIconDuoRegularJelly, CogIconFillRegular as CogIconFillRegularJelly, CogIconRegular as CogIconRegularJelly } from "../static/jelly/c.js";
import { CogIconSolid as CogIconSolidMosaic } from "../static/mosaic/c.js";
import { CogIconDuoSolid as CogIconDuoSolidNotdog, CogIconSolid as CogIconSolidNotdog } from "../static/notdog/c.js";
import { CogIconRegular as CogIconRegularPixel } from "../static/pixel/c.js";
import { CogIconLight as CogIconLightSharp, CogIconRegular as CogIconRegularSharp, CogIconSolid as CogIconSolidSharp, CogIconThin as CogIconThinSharp } from "../static/sharp/c.js";
import { CogIconLight as CogIconLightSharpDuotone, CogIconRegular as CogIconRegularSharpDuotone, CogIconSolid as CogIconSolidSharpDuotone, CogIconThin as CogIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CogIconDuoRegular as CogIconDuoRegularSlab, CogIconPressDuoRegular as CogIconPressDuoRegularSlab, CogIconPressRegular as CogIconPressRegularSlab, CogIconRegular as CogIconRegularSlab } from "../static/slab/c.js";
import { CogIconLight as CogIconLightThumbprint } from "../static/thumbprint/c.js";
import { CogIconDuoSemibold as CogIconDuoSemiboldUtility, CogIconFillSemibold as CogIconFillSemiboldUtility, CogIconSemibold as CogIconSemiboldUtility } from "../static/utility/c.js";
import { CogIconSolid as CogIconSolidVellum } from "../static/vellum/c.js";
import { CogIconSemibold as CogIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CogIconRegularChisel,
  },
  "classic": {
    "light": CogIconLightClassic,
    "regular": CogIconRegularClassic,
    "solid": CogIconSolidClassic,
    "thin": CogIconThinClassic,
  },
  "duotone": {
    "default": CogIconDefaultDuotone,
    "light": CogIconLightDuotone,
    "regular": CogIconRegularDuotone,
    "thin": CogIconThinDuotone,
  },
  "etch": {
    "solid": CogIconSolidEtch,
  },
  "graphite": {
    "thin": CogIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CogIconDuoRegularJelly,
    "fill-regular": CogIconFillRegularJelly,
    "regular": CogIconRegularJelly,
  },
  "mosaic": {
    "solid": CogIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CogIconDuoSolidNotdog,
    "solid": CogIconSolidNotdog,
  },
  "pixel": {
    "regular": CogIconRegularPixel,
  },
  "sharp": {
    "light": CogIconLightSharp,
    "regular": CogIconRegularSharp,
    "solid": CogIconSolidSharp,
    "thin": CogIconThinSharp,
  },
  "sharp-duotone": {
    "light": CogIconLightSharpDuotone,
    "regular": CogIconRegularSharpDuotone,
    "solid": CogIconSolidSharpDuotone,
    "thin": CogIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CogIconDuoRegularSlab,
    "press-duo-regular": CogIconPressDuoRegularSlab,
    "press-regular": CogIconPressRegularSlab,
    "regular": CogIconRegularSlab,
  },
  "thumbprint": {
    "light": CogIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CogIconDuoSemiboldUtility,
    "fill-semibold": CogIconFillSemiboldUtility,
    "semibold": CogIconSemiboldUtility,
  },
  "vellum": {
    "solid": CogIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CogIconSemiboldWhiteboard,
  },
};

export const CogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
