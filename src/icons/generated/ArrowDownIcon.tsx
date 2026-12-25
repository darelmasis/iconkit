import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownIconRegular as ArrowDownIconRegularChisel } from "../static/chisel/a.js";
import { ArrowDownIconLight as ArrowDownIconLightClassic, ArrowDownIconRegular as ArrowDownIconRegularClassic, ArrowDownIconSolid as ArrowDownIconSolidClassic, ArrowDownIconThin as ArrowDownIconThinClassic } from "../static/classic/a.js";
import { ArrowDownIconDefault as ArrowDownIconDefaultDuotone, ArrowDownIconLight as ArrowDownIconLightDuotone, ArrowDownIconRegular as ArrowDownIconRegularDuotone, ArrowDownIconThin as ArrowDownIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownIconSolid as ArrowDownIconSolidEtch } from "../static/etch/a.js";
import { ArrowDownIconThin as ArrowDownIconThinGraphite } from "../static/graphite/a.js";
import { ArrowDownIconDuoRegular as ArrowDownIconDuoRegularJelly, ArrowDownIconFillRegular as ArrowDownIconFillRegularJelly, ArrowDownIconRegular as ArrowDownIconRegularJelly } from "../static/jelly/a.js";
import { ArrowDownIconSolid as ArrowDownIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowDownIconDuoSolid as ArrowDownIconDuoSolidNotdog, ArrowDownIconSolid as ArrowDownIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowDownIconRegular as ArrowDownIconRegularPixel } from "../static/pixel/a.js";
import { ArrowDownIconLight as ArrowDownIconLightSharp, ArrowDownIconRegular as ArrowDownIconRegularSharp, ArrowDownIconSolid as ArrowDownIconSolidSharp, ArrowDownIconThin as ArrowDownIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownIconLight as ArrowDownIconLightSharpDuotone, ArrowDownIconRegular as ArrowDownIconRegularSharpDuotone, ArrowDownIconSolid as ArrowDownIconSolidSharpDuotone, ArrowDownIconThin as ArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowDownIconDuoRegular as ArrowDownIconDuoRegularSlab, ArrowDownIconPressDuoRegular as ArrowDownIconPressDuoRegularSlab, ArrowDownIconPressRegular as ArrowDownIconPressRegularSlab, ArrowDownIconRegular as ArrowDownIconRegularSlab } from "../static/slab/a.js";
import { ArrowDownIconLight as ArrowDownIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowDownIconDuoSemibold as ArrowDownIconDuoSemiboldUtility, ArrowDownIconFillSemibold as ArrowDownIconFillSemiboldUtility, ArrowDownIconSemibold as ArrowDownIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowDownIconSolid as ArrowDownIconSolidVellum } from "../static/vellum/a.js";
import { ArrowDownIconSemibold as ArrowDownIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowDownIconRegularChisel,
  },
  "classic": {
    "light": ArrowDownIconLightClassic,
    "regular": ArrowDownIconRegularClassic,
    "solid": ArrowDownIconSolidClassic,
    "thin": ArrowDownIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownIconDefaultDuotone,
    "light": ArrowDownIconLightDuotone,
    "regular": ArrowDownIconRegularDuotone,
    "thin": ArrowDownIconThinDuotone,
  },
  "etch": {
    "solid": ArrowDownIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowDownIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowDownIconDuoRegularJelly,
    "fill-regular": ArrowDownIconFillRegularJelly,
    "regular": ArrowDownIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowDownIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowDownIconDuoSolidNotdog,
    "solid": ArrowDownIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowDownIconRegularPixel,
  },
  "sharp": {
    "light": ArrowDownIconLightSharp,
    "regular": ArrowDownIconRegularSharp,
    "solid": ArrowDownIconSolidSharp,
    "thin": ArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownIconLightSharpDuotone,
    "regular": ArrowDownIconRegularSharpDuotone,
    "solid": ArrowDownIconSolidSharpDuotone,
    "thin": ArrowDownIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowDownIconDuoRegularSlab,
    "press-duo-regular": ArrowDownIconPressDuoRegularSlab,
    "press-regular": ArrowDownIconPressRegularSlab,
    "regular": ArrowDownIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowDownIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowDownIconDuoSemiboldUtility,
    "fill-semibold": ArrowDownIconFillSemiboldUtility,
    "semibold": ArrowDownIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowDownIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowDownIconSemiboldWhiteboard,
  },
};

export const ArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
