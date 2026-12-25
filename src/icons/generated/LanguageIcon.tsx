import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LanguageIconRegular as LanguageIconRegularChisel } from "../static/chisel/l.js";
import { LanguageIconLight as LanguageIconLightClassic, LanguageIconRegular as LanguageIconRegularClassic, LanguageIconSolid as LanguageIconSolidClassic, LanguageIconThin as LanguageIconThinClassic } from "../static/classic/l.js";
import { LanguageIconDefault as LanguageIconDefaultDuotone, LanguageIconLight as LanguageIconLightDuotone, LanguageIconRegular as LanguageIconRegularDuotone, LanguageIconThin as LanguageIconThinDuotone } from "../static/duotone/l.js";
import { LanguageIconSolid as LanguageIconSolidEtch } from "../static/etch/l.js";
import { LanguageIconThin as LanguageIconThinGraphite } from "../static/graphite/l.js";
import { LanguageIconDuoRegular as LanguageIconDuoRegularJelly, LanguageIconFillRegular as LanguageIconFillRegularJelly, LanguageIconRegular as LanguageIconRegularJelly } from "../static/jelly/l.js";
import { LanguageIconSolid as LanguageIconSolidMosaic } from "../static/mosaic/l.js";
import { LanguageIconDuoSolid as LanguageIconDuoSolidNotdog, LanguageIconSolid as LanguageIconSolidNotdog } from "../static/notdog/l.js";
import { LanguageIconRegular as LanguageIconRegularPixel } from "../static/pixel/l.js";
import { LanguageIconLight as LanguageIconLightSharp, LanguageIconRegular as LanguageIconRegularSharp, LanguageIconSolid as LanguageIconSolidSharp, LanguageIconThin as LanguageIconThinSharp } from "../static/sharp/l.js";
import { LanguageIconLight as LanguageIconLightSharpDuotone, LanguageIconRegular as LanguageIconRegularSharpDuotone, LanguageIconSolid as LanguageIconSolidSharpDuotone, LanguageIconThin as LanguageIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LanguageIconDuoRegular as LanguageIconDuoRegularSlab, LanguageIconPressDuoRegular as LanguageIconPressDuoRegularSlab, LanguageIconPressRegular as LanguageIconPressRegularSlab, LanguageIconRegular as LanguageIconRegularSlab } from "../static/slab/l.js";
import { LanguageIconLight as LanguageIconLightThumbprint } from "../static/thumbprint/l.js";
import { LanguageIconDuoSemibold as LanguageIconDuoSemiboldUtility, LanguageIconFillSemibold as LanguageIconFillSemiboldUtility, LanguageIconSemibold as LanguageIconSemiboldUtility } from "../static/utility/l.js";
import { LanguageIconSolid as LanguageIconSolidVellum } from "../static/vellum/l.js";
import { LanguageIconSemibold as LanguageIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": LanguageIconRegularChisel,
  },
  "classic": {
    "light": LanguageIconLightClassic,
    "regular": LanguageIconRegularClassic,
    "solid": LanguageIconSolidClassic,
    "thin": LanguageIconThinClassic,
  },
  "duotone": {
    "default": LanguageIconDefaultDuotone,
    "light": LanguageIconLightDuotone,
    "regular": LanguageIconRegularDuotone,
    "thin": LanguageIconThinDuotone,
  },
  "etch": {
    "solid": LanguageIconSolidEtch,
  },
  "graphite": {
    "thin": LanguageIconThinGraphite,
  },
  "jelly": {
    "duo-regular": LanguageIconDuoRegularJelly,
    "fill-regular": LanguageIconFillRegularJelly,
    "regular": LanguageIconRegularJelly,
  },
  "mosaic": {
    "solid": LanguageIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": LanguageIconDuoSolidNotdog,
    "solid": LanguageIconSolidNotdog,
  },
  "pixel": {
    "regular": LanguageIconRegularPixel,
  },
  "sharp": {
    "light": LanguageIconLightSharp,
    "regular": LanguageIconRegularSharp,
    "solid": LanguageIconSolidSharp,
    "thin": LanguageIconThinSharp,
  },
  "sharp-duotone": {
    "light": LanguageIconLightSharpDuotone,
    "regular": LanguageIconRegularSharpDuotone,
    "solid": LanguageIconSolidSharpDuotone,
    "thin": LanguageIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": LanguageIconDuoRegularSlab,
    "press-duo-regular": LanguageIconPressDuoRegularSlab,
    "press-regular": LanguageIconPressRegularSlab,
    "regular": LanguageIconRegularSlab,
  },
  "thumbprint": {
    "light": LanguageIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": LanguageIconDuoSemiboldUtility,
    "fill-semibold": LanguageIconFillSemiboldUtility,
    "semibold": LanguageIconSemiboldUtility,
  },
  "vellum": {
    "solid": LanguageIconSolidVellum,
  },
  "whiteboard": {
    "semibold": LanguageIconSemiboldWhiteboard,
  },
};

export const LanguageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
