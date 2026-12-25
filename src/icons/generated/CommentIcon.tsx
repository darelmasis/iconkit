import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentIconRegular as CommentIconRegularChisel } from "../static/chisel/c.js";
import { CommentIconLight as CommentIconLightClassic, CommentIconRegular as CommentIconRegularClassic, CommentIconSolid as CommentIconSolidClassic, CommentIconThin as CommentIconThinClassic } from "../static/classic/c.js";
import { CommentIconLight as CommentIconLightDuotone, CommentIconRegular as CommentIconRegularDuotone, CommentIconThin as CommentIconThinDuotone } from "../static/duotone/c.js";
import { CommentIconSolid as CommentIconSolidEtch } from "../static/etch/c.js";
import { CommentIconThin as CommentIconThinGraphite } from "../static/graphite/c.js";
import { CommentIconDuoRegular as CommentIconDuoRegularJelly, CommentIconFillRegular as CommentIconFillRegularJelly, CommentIconRegular as CommentIconRegularJelly } from "../static/jelly/c.js";
import { CommentIconSolid as CommentIconSolidMosaic } from "../static/mosaic/c.js";
import { CommentIconDuoSolid as CommentIconDuoSolidNotdog, CommentIconSolid as CommentIconSolidNotdog } from "../static/notdog/c.js";
import { CommentIconRegular as CommentIconRegularPixel } from "../static/pixel/c.js";
import { CommentIconLight as CommentIconLightSharp, CommentIconRegular as CommentIconRegularSharp, CommentIconSolid as CommentIconSolidSharp, CommentIconThin as CommentIconThinSharp } from "../static/sharp/c.js";
import { CommentIconLight as CommentIconLightSharpDuotone, CommentIconRegular as CommentIconRegularSharpDuotone, CommentIconThin as CommentIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CommentIconDuoRegular as CommentIconDuoRegularSlab, CommentIconPressDuoRegular as CommentIconPressDuoRegularSlab, CommentIconPressRegular as CommentIconPressRegularSlab, CommentIconRegular as CommentIconRegularSlab } from "../static/slab/c.js";
import { CommentIconLight as CommentIconLightThumbprint } from "../static/thumbprint/c.js";
import { CommentIconDuoSemibold as CommentIconDuoSemiboldUtility, CommentIconFillSemibold as CommentIconFillSemiboldUtility, CommentIconSemibold as CommentIconSemiboldUtility } from "../static/utility/c.js";
import { CommentIconSolid as CommentIconSolidVellum } from "../static/vellum/c.js";
import { CommentIconSemibold as CommentIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CommentIconRegularChisel,
  },
  "classic": {
    "light": CommentIconLightClassic,
    "regular": CommentIconRegularClassic,
    "solid": CommentIconSolidClassic,
    "thin": CommentIconThinClassic,
  },
  "duotone": {
    "light": CommentIconLightDuotone,
    "regular": CommentIconRegularDuotone,
    "thin": CommentIconThinDuotone,
  },
  "etch": {
    "solid": CommentIconSolidEtch,
  },
  "graphite": {
    "thin": CommentIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CommentIconDuoRegularJelly,
    "fill-regular": CommentIconFillRegularJelly,
    "regular": CommentIconRegularJelly,
  },
  "mosaic": {
    "solid": CommentIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CommentIconDuoSolidNotdog,
    "solid": CommentIconSolidNotdog,
  },
  "pixel": {
    "regular": CommentIconRegularPixel,
  },
  "sharp": {
    "light": CommentIconLightSharp,
    "regular": CommentIconRegularSharp,
    "solid": CommentIconSolidSharp,
    "thin": CommentIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentIconLightSharpDuotone,
    "regular": CommentIconRegularSharpDuotone,
    "thin": CommentIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CommentIconDuoRegularSlab,
    "press-duo-regular": CommentIconPressDuoRegularSlab,
    "press-regular": CommentIconPressRegularSlab,
    "regular": CommentIconRegularSlab,
  },
  "thumbprint": {
    "light": CommentIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CommentIconDuoSemiboldUtility,
    "fill-semibold": CommentIconFillSemiboldUtility,
    "semibold": CommentIconSemiboldUtility,
  },
  "vellum": {
    "solid": CommentIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CommentIconSemiboldWhiteboard,
  },
};

export const CommentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
