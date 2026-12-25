import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ThumbsUpIconRegular as ThumbsUpIconRegularChisel } from "../static/chisel/t.js";
import { ThumbsUpIconLight as ThumbsUpIconLightClassic, ThumbsUpIconRegular as ThumbsUpIconRegularClassic, ThumbsUpIconSolid as ThumbsUpIconSolidClassic, ThumbsUpIconThin as ThumbsUpIconThinClassic } from "../static/classic/t.js";
import { ThumbsUpIconDefault as ThumbsUpIconDefaultDuotone, ThumbsUpIconLight as ThumbsUpIconLightDuotone, ThumbsUpIconRegular as ThumbsUpIconRegularDuotone, ThumbsUpIconThin as ThumbsUpIconThinDuotone } from "../static/duotone/t.js";
import { ThumbsUpIconSolid as ThumbsUpIconSolidEtch } from "../static/etch/t.js";
import { ThumbsUpIconThin as ThumbsUpIconThinGraphite } from "../static/graphite/t.js";
import { ThumbsUpIconDuoRegular as ThumbsUpIconDuoRegularJelly, ThumbsUpIconFillRegular as ThumbsUpIconFillRegularJelly, ThumbsUpIconRegular as ThumbsUpIconRegularJelly } from "../static/jelly/t.js";
import { ThumbsUpIconSolid as ThumbsUpIconSolidMosaic } from "../static/mosaic/t.js";
import { ThumbsUpIconDuoSolid as ThumbsUpIconDuoSolidNotdog, ThumbsUpIconSolid as ThumbsUpIconSolidNotdog } from "../static/notdog/t.js";
import { ThumbsUpIconRegular as ThumbsUpIconRegularPixel } from "../static/pixel/t.js";
import { ThumbsUpIconLight as ThumbsUpIconLightSharp, ThumbsUpIconRegular as ThumbsUpIconRegularSharp, ThumbsUpIconSolid as ThumbsUpIconSolidSharp, ThumbsUpIconThin as ThumbsUpIconThinSharp } from "../static/sharp/t.js";
import { ThumbsUpIconLight as ThumbsUpIconLightSharpDuotone, ThumbsUpIconRegular as ThumbsUpIconRegularSharpDuotone, ThumbsUpIconSolid as ThumbsUpIconSolidSharpDuotone, ThumbsUpIconThin as ThumbsUpIconThinSharpDuotone } from "../static/sharp-duotone/t.js";
import { ThumbsUpIconDuoRegular as ThumbsUpIconDuoRegularSlab, ThumbsUpIconPressDuoRegular as ThumbsUpIconPressDuoRegularSlab, ThumbsUpIconPressRegular as ThumbsUpIconPressRegularSlab, ThumbsUpIconRegular as ThumbsUpIconRegularSlab } from "../static/slab/t.js";
import { ThumbsUpIconLight as ThumbsUpIconLightThumbprint } from "../static/thumbprint/t.js";
import { ThumbsUpIconDuoSemibold as ThumbsUpIconDuoSemiboldUtility, ThumbsUpIconFillSemibold as ThumbsUpIconFillSemiboldUtility, ThumbsUpIconSemibold as ThumbsUpIconSemiboldUtility } from "../static/utility/t.js";
import { ThumbsUpIconSolid as ThumbsUpIconSolidVellum } from "../static/vellum/t.js";
import { ThumbsUpIconSemibold as ThumbsUpIconSemiboldWhiteboard } from "../static/whiteboard/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ThumbsUpIconRegularChisel,
  },
  "classic": {
    "light": ThumbsUpIconLightClassic,
    "regular": ThumbsUpIconRegularClassic,
    "solid": ThumbsUpIconSolidClassic,
    "thin": ThumbsUpIconThinClassic,
  },
  "duotone": {
    "default": ThumbsUpIconDefaultDuotone,
    "light": ThumbsUpIconLightDuotone,
    "regular": ThumbsUpIconRegularDuotone,
    "thin": ThumbsUpIconThinDuotone,
  },
  "etch": {
    "solid": ThumbsUpIconSolidEtch,
  },
  "graphite": {
    "thin": ThumbsUpIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ThumbsUpIconDuoRegularJelly,
    "fill-regular": ThumbsUpIconFillRegularJelly,
    "regular": ThumbsUpIconRegularJelly,
  },
  "mosaic": {
    "solid": ThumbsUpIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ThumbsUpIconDuoSolidNotdog,
    "solid": ThumbsUpIconSolidNotdog,
  },
  "pixel": {
    "regular": ThumbsUpIconRegularPixel,
  },
  "sharp": {
    "light": ThumbsUpIconLightSharp,
    "regular": ThumbsUpIconRegularSharp,
    "solid": ThumbsUpIconSolidSharp,
    "thin": ThumbsUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ThumbsUpIconLightSharpDuotone,
    "regular": ThumbsUpIconRegularSharpDuotone,
    "solid": ThumbsUpIconSolidSharpDuotone,
    "thin": ThumbsUpIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ThumbsUpIconDuoRegularSlab,
    "press-duo-regular": ThumbsUpIconPressDuoRegularSlab,
    "press-regular": ThumbsUpIconPressRegularSlab,
    "regular": ThumbsUpIconRegularSlab,
  },
  "thumbprint": {
    "light": ThumbsUpIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ThumbsUpIconDuoSemiboldUtility,
    "fill-semibold": ThumbsUpIconFillSemiboldUtility,
    "semibold": ThumbsUpIconSemiboldUtility,
  },
  "vellum": {
    "solid": ThumbsUpIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ThumbsUpIconSemiboldWhiteboard,
  },
};

export const ThumbsUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
