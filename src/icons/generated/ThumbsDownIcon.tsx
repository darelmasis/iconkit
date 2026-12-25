import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ThumbsDownIconRegular as ThumbsDownIconRegularChisel } from "../static/chisel/t.js";
import { ThumbsDownIconLight as ThumbsDownIconLightClassic, ThumbsDownIconRegular as ThumbsDownIconRegularClassic, ThumbsDownIconSolid as ThumbsDownIconSolidClassic, ThumbsDownIconThin as ThumbsDownIconThinClassic } from "../static/classic/t.js";
import { ThumbsDownIconDefault as ThumbsDownIconDefaultDuotone, ThumbsDownIconLight as ThumbsDownIconLightDuotone, ThumbsDownIconRegular as ThumbsDownIconRegularDuotone, ThumbsDownIconThin as ThumbsDownIconThinDuotone } from "../static/duotone/t.js";
import { ThumbsDownIconSolid as ThumbsDownIconSolidEtch } from "../static/etch/t.js";
import { ThumbsDownIconThin as ThumbsDownIconThinGraphite } from "../static/graphite/t.js";
import { ThumbsDownIconDuoRegular as ThumbsDownIconDuoRegularJelly, ThumbsDownIconFillRegular as ThumbsDownIconFillRegularJelly, ThumbsDownIconRegular as ThumbsDownIconRegularJelly } from "../static/jelly/t.js";
import { ThumbsDownIconSolid as ThumbsDownIconSolidMosaic } from "../static/mosaic/t.js";
import { ThumbsDownIconDuoSolid as ThumbsDownIconDuoSolidNotdog, ThumbsDownIconSolid as ThumbsDownIconSolidNotdog } from "../static/notdog/t.js";
import { ThumbsDownIconRegular as ThumbsDownIconRegularPixel } from "../static/pixel/t.js";
import { ThumbsDownIconLight as ThumbsDownIconLightSharp, ThumbsDownIconRegular as ThumbsDownIconRegularSharp, ThumbsDownIconSolid as ThumbsDownIconSolidSharp, ThumbsDownIconThin as ThumbsDownIconThinSharp } from "../static/sharp/t.js";
import { ThumbsDownIconLight as ThumbsDownIconLightSharpDuotone, ThumbsDownIconRegular as ThumbsDownIconRegularSharpDuotone, ThumbsDownIconSolid as ThumbsDownIconSolidSharpDuotone, ThumbsDownIconThin as ThumbsDownIconThinSharpDuotone } from "../static/sharp-duotone/t.js";
import { ThumbsDownIconDuoRegular as ThumbsDownIconDuoRegularSlab, ThumbsDownIconPressDuoRegular as ThumbsDownIconPressDuoRegularSlab, ThumbsDownIconPressRegular as ThumbsDownIconPressRegularSlab, ThumbsDownIconRegular as ThumbsDownIconRegularSlab } from "../static/slab/t.js";
import { ThumbsDownIconLight as ThumbsDownIconLightThumbprint } from "../static/thumbprint/t.js";
import { ThumbsDownIconDuoSemibold as ThumbsDownIconDuoSemiboldUtility, ThumbsDownIconFillSemibold as ThumbsDownIconFillSemiboldUtility, ThumbsDownIconSemibold as ThumbsDownIconSemiboldUtility } from "../static/utility/t.js";
import { ThumbsDownIconSolid as ThumbsDownIconSolidVellum } from "../static/vellum/t.js";
import { ThumbsDownIconSemibold as ThumbsDownIconSemiboldWhiteboard } from "../static/whiteboard/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ThumbsDownIconRegularChisel,
  },
  "classic": {
    "light": ThumbsDownIconLightClassic,
    "regular": ThumbsDownIconRegularClassic,
    "solid": ThumbsDownIconSolidClassic,
    "thin": ThumbsDownIconThinClassic,
  },
  "duotone": {
    "default": ThumbsDownIconDefaultDuotone,
    "light": ThumbsDownIconLightDuotone,
    "regular": ThumbsDownIconRegularDuotone,
    "thin": ThumbsDownIconThinDuotone,
  },
  "etch": {
    "solid": ThumbsDownIconSolidEtch,
  },
  "graphite": {
    "thin": ThumbsDownIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ThumbsDownIconDuoRegularJelly,
    "fill-regular": ThumbsDownIconFillRegularJelly,
    "regular": ThumbsDownIconRegularJelly,
  },
  "mosaic": {
    "solid": ThumbsDownIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ThumbsDownIconDuoSolidNotdog,
    "solid": ThumbsDownIconSolidNotdog,
  },
  "pixel": {
    "regular": ThumbsDownIconRegularPixel,
  },
  "sharp": {
    "light": ThumbsDownIconLightSharp,
    "regular": ThumbsDownIconRegularSharp,
    "solid": ThumbsDownIconSolidSharp,
    "thin": ThumbsDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ThumbsDownIconLightSharpDuotone,
    "regular": ThumbsDownIconRegularSharpDuotone,
    "solid": ThumbsDownIconSolidSharpDuotone,
    "thin": ThumbsDownIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ThumbsDownIconDuoRegularSlab,
    "press-duo-regular": ThumbsDownIconPressDuoRegularSlab,
    "press-regular": ThumbsDownIconPressRegularSlab,
    "regular": ThumbsDownIconRegularSlab,
  },
  "thumbprint": {
    "light": ThumbsDownIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ThumbsDownIconDuoSemiboldUtility,
    "fill-semibold": ThumbsDownIconFillSemiboldUtility,
    "semibold": ThumbsDownIconSemiboldUtility,
  },
  "vellum": {
    "solid": ThumbsDownIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ThumbsDownIconSemiboldWhiteboard,
  },
};

export const ThumbsDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
