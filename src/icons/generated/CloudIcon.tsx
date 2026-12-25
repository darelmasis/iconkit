import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudIconRegular as CloudIconRegularChisel } from "../static/chisel/c.js";
import { CloudIconLight as CloudIconLightClassic, CloudIconRegular as CloudIconRegularClassic, CloudIconSolid as CloudIconSolidClassic, CloudIconThin as CloudIconThinClassic } from "../static/classic/c.js";
import { CloudIconLight as CloudIconLightDuotone, CloudIconRegular as CloudIconRegularDuotone, CloudIconThin as CloudIconThinDuotone } from "../static/duotone/c.js";
import { CloudIconSolid as CloudIconSolidEtch } from "../static/etch/c.js";
import { CloudIconThin as CloudIconThinGraphite } from "../static/graphite/c.js";
import { CloudIconDuoRegular as CloudIconDuoRegularJelly, CloudIconFillRegular as CloudIconFillRegularJelly, CloudIconRegular as CloudIconRegularJelly } from "../static/jelly/c.js";
import { CloudIconSolid as CloudIconSolidMosaic } from "../static/mosaic/c.js";
import { CloudIconDuoSolid as CloudIconDuoSolidNotdog, CloudIconSolid as CloudIconSolidNotdog } from "../static/notdog/c.js";
import { CloudIconRegular as CloudIconRegularPixel } from "../static/pixel/c.js";
import { CloudIconLight as CloudIconLightSharp, CloudIconRegular as CloudIconRegularSharp, CloudIconSolid as CloudIconSolidSharp, CloudIconThin as CloudIconThinSharp } from "../static/sharp/c.js";
import { CloudIconLight as CloudIconLightSharpDuotone, CloudIconRegular as CloudIconRegularSharpDuotone, CloudIconThin as CloudIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CloudIconDuoRegular as CloudIconDuoRegularSlab, CloudIconPressDuoRegular as CloudIconPressDuoRegularSlab, CloudIconPressRegular as CloudIconPressRegularSlab, CloudIconRegular as CloudIconRegularSlab } from "../static/slab/c.js";
import { CloudIconLight as CloudIconLightThumbprint } from "../static/thumbprint/c.js";
import { CloudIconDuoSemibold as CloudIconDuoSemiboldUtility, CloudIconFillSemibold as CloudIconFillSemiboldUtility, CloudIconSemibold as CloudIconSemiboldUtility } from "../static/utility/c.js";
import { CloudIconSolid as CloudIconSolidVellum } from "../static/vellum/c.js";
import { CloudIconSemibold as CloudIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CloudIconRegularChisel,
  },
  "classic": {
    "light": CloudIconLightClassic,
    "regular": CloudIconRegularClassic,
    "solid": CloudIconSolidClassic,
    "thin": CloudIconThinClassic,
  },
  "duotone": {
    "light": CloudIconLightDuotone,
    "regular": CloudIconRegularDuotone,
    "thin": CloudIconThinDuotone,
  },
  "etch": {
    "solid": CloudIconSolidEtch,
  },
  "graphite": {
    "thin": CloudIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CloudIconDuoRegularJelly,
    "fill-regular": CloudIconFillRegularJelly,
    "regular": CloudIconRegularJelly,
  },
  "mosaic": {
    "solid": CloudIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CloudIconDuoSolidNotdog,
    "solid": CloudIconSolidNotdog,
  },
  "pixel": {
    "regular": CloudIconRegularPixel,
  },
  "sharp": {
    "light": CloudIconLightSharp,
    "regular": CloudIconRegularSharp,
    "solid": CloudIconSolidSharp,
    "thin": CloudIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudIconLightSharpDuotone,
    "regular": CloudIconRegularSharpDuotone,
    "thin": CloudIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CloudIconDuoRegularSlab,
    "press-duo-regular": CloudIconPressDuoRegularSlab,
    "press-regular": CloudIconPressRegularSlab,
    "regular": CloudIconRegularSlab,
  },
  "thumbprint": {
    "light": CloudIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CloudIconDuoSemiboldUtility,
    "fill-semibold": CloudIconFillSemiboldUtility,
    "semibold": CloudIconSemiboldUtility,
  },
  "vellum": {
    "solid": CloudIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CloudIconSemiboldWhiteboard,
  },
};

export const CloudIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
