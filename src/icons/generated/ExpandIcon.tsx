import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ExpandIconRegular as ExpandIconRegularChisel } from "../static/chisel/e.js";
import { ExpandIconLight as ExpandIconLightClassic, ExpandIconRegular as ExpandIconRegularClassic, ExpandIconSolid as ExpandIconSolidClassic, ExpandIconThin as ExpandIconThinClassic } from "../static/classic/e.js";
import { ExpandIconDefault as ExpandIconDefaultDuotone, ExpandIconLight as ExpandIconLightDuotone, ExpandIconRegular as ExpandIconRegularDuotone, ExpandIconThin as ExpandIconThinDuotone } from "../static/duotone/e.js";
import { ExpandIconSolid as ExpandIconSolidEtch } from "../static/etch/e.js";
import { ExpandIconThin as ExpandIconThinGraphite } from "../static/graphite/e.js";
import { ExpandIconDuoRegular as ExpandIconDuoRegularJelly, ExpandIconFillRegular as ExpandIconFillRegularJelly, ExpandIconRegular as ExpandIconRegularJelly } from "../static/jelly/e.js";
import { ExpandIconSolid as ExpandIconSolidMosaic } from "../static/mosaic/e.js";
import { ExpandIconDuoSolid as ExpandIconDuoSolidNotdog, ExpandIconSolid as ExpandIconSolidNotdog } from "../static/notdog/e.js";
import { ExpandIconRegular as ExpandIconRegularPixel } from "../static/pixel/e.js";
import { ExpandIconLight as ExpandIconLightSharp, ExpandIconRegular as ExpandIconRegularSharp, ExpandIconSolid as ExpandIconSolidSharp, ExpandIconThin as ExpandIconThinSharp } from "../static/sharp/e.js";
import { ExpandIconLight as ExpandIconLightSharpDuotone, ExpandIconRegular as ExpandIconRegularSharpDuotone, ExpandIconSolid as ExpandIconSolidSharpDuotone, ExpandIconThin as ExpandIconThinSharpDuotone } from "../static/sharp-duotone/e.js";
import { ExpandIconDuoRegular as ExpandIconDuoRegularSlab, ExpandIconPressDuoRegular as ExpandIconPressDuoRegularSlab, ExpandIconPressRegular as ExpandIconPressRegularSlab, ExpandIconRegular as ExpandIconRegularSlab } from "../static/slab/e.js";
import { ExpandIconLight as ExpandIconLightThumbprint } from "../static/thumbprint/e.js";
import { ExpandIconDuoSemibold as ExpandIconDuoSemiboldUtility, ExpandIconFillSemibold as ExpandIconFillSemiboldUtility, ExpandIconSemibold as ExpandIconSemiboldUtility } from "../static/utility/e.js";
import { ExpandIconSolid as ExpandIconSolidVellum } from "../static/vellum/e.js";
import { ExpandIconSemibold as ExpandIconSemiboldWhiteboard } from "../static/whiteboard/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ExpandIconRegularChisel,
  },
  "classic": {
    "light": ExpandIconLightClassic,
    "regular": ExpandIconRegularClassic,
    "solid": ExpandIconSolidClassic,
    "thin": ExpandIconThinClassic,
  },
  "duotone": {
    "default": ExpandIconDefaultDuotone,
    "light": ExpandIconLightDuotone,
    "regular": ExpandIconRegularDuotone,
    "thin": ExpandIconThinDuotone,
  },
  "etch": {
    "solid": ExpandIconSolidEtch,
  },
  "graphite": {
    "thin": ExpandIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ExpandIconDuoRegularJelly,
    "fill-regular": ExpandIconFillRegularJelly,
    "regular": ExpandIconRegularJelly,
  },
  "mosaic": {
    "solid": ExpandIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ExpandIconDuoSolidNotdog,
    "solid": ExpandIconSolidNotdog,
  },
  "pixel": {
    "regular": ExpandIconRegularPixel,
  },
  "sharp": {
    "light": ExpandIconLightSharp,
    "regular": ExpandIconRegularSharp,
    "solid": ExpandIconSolidSharp,
    "thin": ExpandIconThinSharp,
  },
  "sharp-duotone": {
    "light": ExpandIconLightSharpDuotone,
    "regular": ExpandIconRegularSharpDuotone,
    "solid": ExpandIconSolidSharpDuotone,
    "thin": ExpandIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ExpandIconDuoRegularSlab,
    "press-duo-regular": ExpandIconPressDuoRegularSlab,
    "press-regular": ExpandIconPressRegularSlab,
    "regular": ExpandIconRegularSlab,
  },
  "thumbprint": {
    "light": ExpandIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ExpandIconDuoSemiboldUtility,
    "fill-semibold": ExpandIconFillSemiboldUtility,
    "semibold": ExpandIconSemiboldUtility,
  },
  "vellum": {
    "solid": ExpandIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ExpandIconSemiboldWhiteboard,
  },
};

export const ExpandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
