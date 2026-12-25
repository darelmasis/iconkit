import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CheckIconRegular as CheckIconRegularChisel } from "../static/chisel/c.js";
import { CheckIconLight as CheckIconLightClassic, CheckIconRegular as CheckIconRegularClassic, CheckIconSolid as CheckIconSolidClassic, CheckIconThin as CheckIconThinClassic } from "../static/classic/c.js";
import { CheckIconLight as CheckIconLightDuotone, CheckIconRegular as CheckIconRegularDuotone, CheckIconThin as CheckIconThinDuotone } from "../static/duotone/c.js";
import { CheckIconSolid as CheckIconSolidEtch } from "../static/etch/c.js";
import { CheckIconThin as CheckIconThinGraphite } from "../static/graphite/c.js";
import { CheckIconDuoRegular as CheckIconDuoRegularJelly, CheckIconFillRegular as CheckIconFillRegularJelly, CheckIconRegular as CheckIconRegularJelly } from "../static/jelly/c.js";
import { CheckIconSolid as CheckIconSolidMosaic } from "../static/mosaic/c.js";
import { CheckIconDuoSolid as CheckIconDuoSolidNotdog, CheckIconSolid as CheckIconSolidNotdog } from "../static/notdog/c.js";
import { CheckIconRegular as CheckIconRegularPixel } from "../static/pixel/c.js";
import { CheckIconLight as CheckIconLightSharp, CheckIconRegular as CheckIconRegularSharp, CheckIconSolid as CheckIconSolidSharp, CheckIconThin as CheckIconThinSharp } from "../static/sharp/c.js";
import { CheckIconLight as CheckIconLightSharpDuotone, CheckIconRegular as CheckIconRegularSharpDuotone, CheckIconThin as CheckIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CheckIconDuoRegular as CheckIconDuoRegularSlab, CheckIconPressDuoRegular as CheckIconPressDuoRegularSlab, CheckIconPressRegular as CheckIconPressRegularSlab, CheckIconRegular as CheckIconRegularSlab } from "../static/slab/c.js";
import { CheckIconLight as CheckIconLightThumbprint } from "../static/thumbprint/c.js";
import { CheckIconDuoSemibold as CheckIconDuoSemiboldUtility, CheckIconFillSemibold as CheckIconFillSemiboldUtility, CheckIconSemibold as CheckIconSemiboldUtility } from "../static/utility/c.js";
import { CheckIconSolid as CheckIconSolidVellum } from "../static/vellum/c.js";
import { CheckIconSemibold as CheckIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CheckIconRegularChisel,
  },
  "classic": {
    "light": CheckIconLightClassic,
    "regular": CheckIconRegularClassic,
    "solid": CheckIconSolidClassic,
    "thin": CheckIconThinClassic,
  },
  "duotone": {
    "light": CheckIconLightDuotone,
    "regular": CheckIconRegularDuotone,
    "thin": CheckIconThinDuotone,
  },
  "etch": {
    "solid": CheckIconSolidEtch,
  },
  "graphite": {
    "thin": CheckIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CheckIconDuoRegularJelly,
    "fill-regular": CheckIconFillRegularJelly,
    "regular": CheckIconRegularJelly,
  },
  "mosaic": {
    "solid": CheckIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CheckIconDuoSolidNotdog,
    "solid": CheckIconSolidNotdog,
  },
  "pixel": {
    "regular": CheckIconRegularPixel,
  },
  "sharp": {
    "light": CheckIconLightSharp,
    "regular": CheckIconRegularSharp,
    "solid": CheckIconSolidSharp,
    "thin": CheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": CheckIconLightSharpDuotone,
    "regular": CheckIconRegularSharpDuotone,
    "thin": CheckIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CheckIconDuoRegularSlab,
    "press-duo-regular": CheckIconPressDuoRegularSlab,
    "press-regular": CheckIconPressRegularSlab,
    "regular": CheckIconRegularSlab,
  },
  "thumbprint": {
    "light": CheckIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CheckIconDuoSemiboldUtility,
    "fill-semibold": CheckIconFillSemiboldUtility,
    "semibold": CheckIconSemiboldUtility,
  },
  "vellum": {
    "solid": CheckIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CheckIconSemiboldWhiteboard,
  },
};

export const CheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
