import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ThumbTackIconRegular as ThumbTackIconRegularChisel } from "../static/chisel/t.js";
import { ThumbTackIconLight as ThumbTackIconLightClassic, ThumbTackIconRegular as ThumbTackIconRegularClassic, ThumbTackIconSolid as ThumbTackIconSolidClassic, ThumbTackIconThin as ThumbTackIconThinClassic } from "../static/classic/t.js";
import { ThumbTackIconDefault as ThumbTackIconDefaultDuotone, ThumbTackIconLight as ThumbTackIconLightDuotone, ThumbTackIconRegular as ThumbTackIconRegularDuotone, ThumbTackIconThin as ThumbTackIconThinDuotone } from "../static/duotone/t.js";
import { ThumbTackIconSolid as ThumbTackIconSolidEtch } from "../static/etch/t.js";
import { ThumbTackIconThin as ThumbTackIconThinGraphite } from "../static/graphite/t.js";
import { ThumbTackIconDuoRegular as ThumbTackIconDuoRegularJelly, ThumbTackIconFillRegular as ThumbTackIconFillRegularJelly, ThumbTackIconRegular as ThumbTackIconRegularJelly } from "../static/jelly/t.js";
import { ThumbTackIconSolid as ThumbTackIconSolidMosaic } from "../static/mosaic/t.js";
import { ThumbTackIconDuoSolid as ThumbTackIconDuoSolidNotdog, ThumbTackIconSolid as ThumbTackIconSolidNotdog } from "../static/notdog/t.js";
import { ThumbTackIconRegular as ThumbTackIconRegularPixel } from "../static/pixel/t.js";
import { ThumbTackIconLight as ThumbTackIconLightSharp, ThumbTackIconRegular as ThumbTackIconRegularSharp, ThumbTackIconSolid as ThumbTackIconSolidSharp, ThumbTackIconThin as ThumbTackIconThinSharp } from "../static/sharp/t.js";
import { ThumbTackIconLight as ThumbTackIconLightSharpDuotone, ThumbTackIconRegular as ThumbTackIconRegularSharpDuotone, ThumbTackIconSolid as ThumbTackIconSolidSharpDuotone, ThumbTackIconThin as ThumbTackIconThinSharpDuotone } from "../static/sharp-duotone/t.js";
import { ThumbTackIconDuoRegular as ThumbTackIconDuoRegularSlab, ThumbTackIconPressDuoRegular as ThumbTackIconPressDuoRegularSlab, ThumbTackIconPressRegular as ThumbTackIconPressRegularSlab, ThumbTackIconRegular as ThumbTackIconRegularSlab } from "../static/slab/t.js";
import { ThumbTackIconLight as ThumbTackIconLightThumbprint } from "../static/thumbprint/t.js";
import { ThumbTackIconDuoSemibold as ThumbTackIconDuoSemiboldUtility, ThumbTackIconFillSemibold as ThumbTackIconFillSemiboldUtility, ThumbTackIconSemibold as ThumbTackIconSemiboldUtility } from "../static/utility/t.js";
import { ThumbTackIconSolid as ThumbTackIconSolidVellum } from "../static/vellum/t.js";
import { ThumbTackIconSemibold as ThumbTackIconSemiboldWhiteboard } from "../static/whiteboard/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ThumbTackIconRegularChisel,
  },
  "classic": {
    "light": ThumbTackIconLightClassic,
    "regular": ThumbTackIconRegularClassic,
    "solid": ThumbTackIconSolidClassic,
    "thin": ThumbTackIconThinClassic,
  },
  "duotone": {
    "default": ThumbTackIconDefaultDuotone,
    "light": ThumbTackIconLightDuotone,
    "regular": ThumbTackIconRegularDuotone,
    "thin": ThumbTackIconThinDuotone,
  },
  "etch": {
    "solid": ThumbTackIconSolidEtch,
  },
  "graphite": {
    "thin": ThumbTackIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ThumbTackIconDuoRegularJelly,
    "fill-regular": ThumbTackIconFillRegularJelly,
    "regular": ThumbTackIconRegularJelly,
  },
  "mosaic": {
    "solid": ThumbTackIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ThumbTackIconDuoSolidNotdog,
    "solid": ThumbTackIconSolidNotdog,
  },
  "pixel": {
    "regular": ThumbTackIconRegularPixel,
  },
  "sharp": {
    "light": ThumbTackIconLightSharp,
    "regular": ThumbTackIconRegularSharp,
    "solid": ThumbTackIconSolidSharp,
    "thin": ThumbTackIconThinSharp,
  },
  "sharp-duotone": {
    "light": ThumbTackIconLightSharpDuotone,
    "regular": ThumbTackIconRegularSharpDuotone,
    "solid": ThumbTackIconSolidSharpDuotone,
    "thin": ThumbTackIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ThumbTackIconDuoRegularSlab,
    "press-duo-regular": ThumbTackIconPressDuoRegularSlab,
    "press-regular": ThumbTackIconPressRegularSlab,
    "regular": ThumbTackIconRegularSlab,
  },
  "thumbprint": {
    "light": ThumbTackIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ThumbTackIconDuoSemiboldUtility,
    "fill-semibold": ThumbTackIconFillSemiboldUtility,
    "semibold": ThumbTackIconSemiboldUtility,
  },
  "vellum": {
    "solid": ThumbTackIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ThumbTackIconSemiboldWhiteboard,
  },
};

export const ThumbTackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
