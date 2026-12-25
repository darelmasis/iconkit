import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleUserIconRegular as CircleUserIconRegularChisel } from "../static/chisel/c.js";
import { CircleUserIconLight as CircleUserIconLightClassic, CircleUserIconRegular as CircleUserIconRegularClassic, CircleUserIconSolid as CircleUserIconSolidClassic, CircleUserIconThin as CircleUserIconThinClassic } from "../static/classic/c.js";
import { CircleUserIconDefault as CircleUserIconDefaultDuotone, CircleUserIconLight as CircleUserIconLightDuotone, CircleUserIconRegular as CircleUserIconRegularDuotone, CircleUserIconThin as CircleUserIconThinDuotone } from "../static/duotone/c.js";
import { CircleUserIconSolid as CircleUserIconSolidEtch } from "../static/etch/c.js";
import { CircleUserIconThin as CircleUserIconThinGraphite } from "../static/graphite/c.js";
import { CircleUserIconDuoRegular as CircleUserIconDuoRegularJelly, CircleUserIconFillRegular as CircleUserIconFillRegularJelly, CircleUserIconRegular as CircleUserIconRegularJelly } from "../static/jelly/c.js";
import { CircleUserIconSolid as CircleUserIconSolidMosaic } from "../static/mosaic/c.js";
import { CircleUserIconDuoSolid as CircleUserIconDuoSolidNotdog, CircleUserIconSolid as CircleUserIconSolidNotdog } from "../static/notdog/c.js";
import { CircleUserIconRegular as CircleUserIconRegularPixel } from "../static/pixel/c.js";
import { CircleUserIconLight as CircleUserIconLightSharp, CircleUserIconRegular as CircleUserIconRegularSharp, CircleUserIconSolid as CircleUserIconSolidSharp, CircleUserIconThin as CircleUserIconThinSharp } from "../static/sharp/c.js";
import { CircleUserIconLight as CircleUserIconLightSharpDuotone, CircleUserIconRegular as CircleUserIconRegularSharpDuotone, CircleUserIconSolid as CircleUserIconSolidSharpDuotone, CircleUserIconThin as CircleUserIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CircleUserIconDuoRegular as CircleUserIconDuoRegularSlab, CircleUserIconPressDuoRegular as CircleUserIconPressDuoRegularSlab, CircleUserIconPressRegular as CircleUserIconPressRegularSlab, CircleUserIconRegular as CircleUserIconRegularSlab } from "../static/slab/c.js";
import { CircleUserIconLight as CircleUserIconLightThumbprint } from "../static/thumbprint/c.js";
import { CircleUserIconDuoSemibold as CircleUserIconDuoSemiboldUtility, CircleUserIconFillSemibold as CircleUserIconFillSemiboldUtility, CircleUserIconSemibold as CircleUserIconSemiboldUtility } from "../static/utility/c.js";
import { CircleUserIconSolid as CircleUserIconSolidVellum } from "../static/vellum/c.js";
import { CircleUserIconSemibold as CircleUserIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CircleUserIconRegularChisel,
  },
  "classic": {
    "light": CircleUserIconLightClassic,
    "regular": CircleUserIconRegularClassic,
    "solid": CircleUserIconSolidClassic,
    "thin": CircleUserIconThinClassic,
  },
  "duotone": {
    "default": CircleUserIconDefaultDuotone,
    "light": CircleUserIconLightDuotone,
    "regular": CircleUserIconRegularDuotone,
    "thin": CircleUserIconThinDuotone,
  },
  "etch": {
    "solid": CircleUserIconSolidEtch,
  },
  "graphite": {
    "thin": CircleUserIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CircleUserIconDuoRegularJelly,
    "fill-regular": CircleUserIconFillRegularJelly,
    "regular": CircleUserIconRegularJelly,
  },
  "mosaic": {
    "solid": CircleUserIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CircleUserIconDuoSolidNotdog,
    "solid": CircleUserIconSolidNotdog,
  },
  "pixel": {
    "regular": CircleUserIconRegularPixel,
  },
  "sharp": {
    "light": CircleUserIconLightSharp,
    "regular": CircleUserIconRegularSharp,
    "solid": CircleUserIconSolidSharp,
    "thin": CircleUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleUserIconLightSharpDuotone,
    "regular": CircleUserIconRegularSharpDuotone,
    "solid": CircleUserIconSolidSharpDuotone,
    "thin": CircleUserIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CircleUserIconDuoRegularSlab,
    "press-duo-regular": CircleUserIconPressDuoRegularSlab,
    "press-regular": CircleUserIconPressRegularSlab,
    "regular": CircleUserIconRegularSlab,
  },
  "thumbprint": {
    "light": CircleUserIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CircleUserIconDuoSemiboldUtility,
    "fill-semibold": CircleUserIconFillSemiboldUtility,
    "semibold": CircleUserIconSemiboldUtility,
  },
  "vellum": {
    "solid": CircleUserIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CircleUserIconSemiboldWhiteboard,
  },
};

export const CircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
