import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentsIconRegular as CommentsIconRegularChisel } from "../static/chisel/c.js";
import { CommentsIconLight as CommentsIconLightClassic, CommentsIconRegular as CommentsIconRegularClassic, CommentsIconSolid as CommentsIconSolidClassic, CommentsIconThin as CommentsIconThinClassic } from "../static/classic/c.js";
import { CommentsIconDefault as CommentsIconDefaultDuotone, CommentsIconLight as CommentsIconLightDuotone, CommentsIconRegular as CommentsIconRegularDuotone, CommentsIconThin as CommentsIconThinDuotone } from "../static/duotone/c.js";
import { CommentsIconSolid as CommentsIconSolidEtch } from "../static/etch/c.js";
import { CommentsIconThin as CommentsIconThinGraphite } from "../static/graphite/c.js";
import { CommentsIconDuoRegular as CommentsIconDuoRegularJelly, CommentsIconFillRegular as CommentsIconFillRegularJelly, CommentsIconRegular as CommentsIconRegularJelly } from "../static/jelly/c.js";
import { CommentsIconSolid as CommentsIconSolidMosaic } from "../static/mosaic/c.js";
import { CommentsIconDuoSolid as CommentsIconDuoSolidNotdog, CommentsIconSolid as CommentsIconSolidNotdog } from "../static/notdog/c.js";
import { CommentsIconRegular as CommentsIconRegularPixel } from "../static/pixel/c.js";
import { CommentsIconLight as CommentsIconLightSharp, CommentsIconRegular as CommentsIconRegularSharp, CommentsIconSolid as CommentsIconSolidSharp, CommentsIconThin as CommentsIconThinSharp } from "../static/sharp/c.js";
import { CommentsIconLight as CommentsIconLightSharpDuotone, CommentsIconRegular as CommentsIconRegularSharpDuotone, CommentsIconSolid as CommentsIconSolidSharpDuotone, CommentsIconThin as CommentsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CommentsIconDuoRegular as CommentsIconDuoRegularSlab, CommentsIconPressDuoRegular as CommentsIconPressDuoRegularSlab, CommentsIconPressRegular as CommentsIconPressRegularSlab, CommentsIconRegular as CommentsIconRegularSlab } from "../static/slab/c.js";
import { CommentsIconLight as CommentsIconLightThumbprint } from "../static/thumbprint/c.js";
import { CommentsIconDuoSemibold as CommentsIconDuoSemiboldUtility, CommentsIconFillSemibold as CommentsIconFillSemiboldUtility, CommentsIconSemibold as CommentsIconSemiboldUtility } from "../static/utility/c.js";
import { CommentsIconSolid as CommentsIconSolidVellum } from "../static/vellum/c.js";
import { CommentsIconSemibold as CommentsIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CommentsIconRegularChisel,
  },
  "classic": {
    "light": CommentsIconLightClassic,
    "regular": CommentsIconRegularClassic,
    "solid": CommentsIconSolidClassic,
    "thin": CommentsIconThinClassic,
  },
  "duotone": {
    "default": CommentsIconDefaultDuotone,
    "light": CommentsIconLightDuotone,
    "regular": CommentsIconRegularDuotone,
    "thin": CommentsIconThinDuotone,
  },
  "etch": {
    "solid": CommentsIconSolidEtch,
  },
  "graphite": {
    "thin": CommentsIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CommentsIconDuoRegularJelly,
    "fill-regular": CommentsIconFillRegularJelly,
    "regular": CommentsIconRegularJelly,
  },
  "mosaic": {
    "solid": CommentsIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CommentsIconDuoSolidNotdog,
    "solid": CommentsIconSolidNotdog,
  },
  "pixel": {
    "regular": CommentsIconRegularPixel,
  },
  "sharp": {
    "light": CommentsIconLightSharp,
    "regular": CommentsIconRegularSharp,
    "solid": CommentsIconSolidSharp,
    "thin": CommentsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentsIconLightSharpDuotone,
    "regular": CommentsIconRegularSharpDuotone,
    "solid": CommentsIconSolidSharpDuotone,
    "thin": CommentsIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CommentsIconDuoRegularSlab,
    "press-duo-regular": CommentsIconPressDuoRegularSlab,
    "press-regular": CommentsIconPressRegularSlab,
    "regular": CommentsIconRegularSlab,
  },
  "thumbprint": {
    "light": CommentsIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CommentsIconDuoSemiboldUtility,
    "fill-semibold": CommentsIconFillSemiboldUtility,
    "semibold": CommentsIconSemiboldUtility,
  },
  "vellum": {
    "solid": CommentsIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CommentsIconSemiboldWhiteboard,
  },
};

export const CommentsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
