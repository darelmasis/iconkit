import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TagIconRegular as TagIconRegularChisel } from "../static/chisel/t.js";
import { TagIconLight as TagIconLightClassic, TagIconRegular as TagIconRegularClassic, TagIconSolid as TagIconSolidClassic, TagIconThin as TagIconThinClassic } from "../static/classic/t.js";
import { TagIconLight as TagIconLightDuotone, TagIconRegular as TagIconRegularDuotone, TagIconThin as TagIconThinDuotone } from "../static/duotone/t.js";
import { TagIconSolid as TagIconSolidEtch } from "../static/etch/t.js";
import { TagIconThin as TagIconThinGraphite } from "../static/graphite/t.js";
import { TagIconDuoRegular as TagIconDuoRegularJelly, TagIconFillRegular as TagIconFillRegularJelly, TagIconRegular as TagIconRegularJelly } from "../static/jelly/t.js";
import { TagIconSolid as TagIconSolidMosaic } from "../static/mosaic/t.js";
import { TagIconDuoSolid as TagIconDuoSolidNotdog, TagIconSolid as TagIconSolidNotdog } from "../static/notdog/t.js";
import { TagIconRegular as TagIconRegularPixel } from "../static/pixel/t.js";
import { TagIconLight as TagIconLightSharp, TagIconRegular as TagIconRegularSharp, TagIconSolid as TagIconSolidSharp, TagIconThin as TagIconThinSharp } from "../static/sharp/t.js";
import { TagIconLight as TagIconLightSharpDuotone, TagIconRegular as TagIconRegularSharpDuotone, TagIconThin as TagIconThinSharpDuotone } from "../static/sharp-duotone/t.js";
import { TagIconDuoRegular as TagIconDuoRegularSlab, TagIconPressDuoRegular as TagIconPressDuoRegularSlab, TagIconPressRegular as TagIconPressRegularSlab, TagIconRegular as TagIconRegularSlab } from "../static/slab/t.js";
import { TagIconLight as TagIconLightThumbprint } from "../static/thumbprint/t.js";
import { TagIconDuoSemibold as TagIconDuoSemiboldUtility, TagIconFillSemibold as TagIconFillSemiboldUtility, TagIconSemibold as TagIconSemiboldUtility } from "../static/utility/t.js";
import { TagIconSolid as TagIconSolidVellum } from "../static/vellum/t.js";
import { TagIconSemibold as TagIconSemiboldWhiteboard } from "../static/whiteboard/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": TagIconRegularChisel,
  },
  "classic": {
    "light": TagIconLightClassic,
    "regular": TagIconRegularClassic,
    "solid": TagIconSolidClassic,
    "thin": TagIconThinClassic,
  },
  "duotone": {
    "light": TagIconLightDuotone,
    "regular": TagIconRegularDuotone,
    "thin": TagIconThinDuotone,
  },
  "etch": {
    "solid": TagIconSolidEtch,
  },
  "graphite": {
    "thin": TagIconThinGraphite,
  },
  "jelly": {
    "duo-regular": TagIconDuoRegularJelly,
    "fill-regular": TagIconFillRegularJelly,
    "regular": TagIconRegularJelly,
  },
  "mosaic": {
    "solid": TagIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": TagIconDuoSolidNotdog,
    "solid": TagIconSolidNotdog,
  },
  "pixel": {
    "regular": TagIconRegularPixel,
  },
  "sharp": {
    "light": TagIconLightSharp,
    "regular": TagIconRegularSharp,
    "solid": TagIconSolidSharp,
    "thin": TagIconThinSharp,
  },
  "sharp-duotone": {
    "light": TagIconLightSharpDuotone,
    "regular": TagIconRegularSharpDuotone,
    "thin": TagIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": TagIconDuoRegularSlab,
    "press-duo-regular": TagIconPressDuoRegularSlab,
    "press-regular": TagIconPressRegularSlab,
    "regular": TagIconRegularSlab,
  },
  "thumbprint": {
    "light": TagIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": TagIconDuoSemiboldUtility,
    "fill-semibold": TagIconFillSemiboldUtility,
    "semibold": TagIconSemiboldUtility,
  },
  "vellum": {
    "solid": TagIconSolidVellum,
  },
  "whiteboard": {
    "semibold": TagIconSemiboldWhiteboard,
  },
};

export const TagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
