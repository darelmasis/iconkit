import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpIconRegular as ArrowUpIconRegularChisel } from "../static/chisel/a.js";
import { ArrowUpIconLight as ArrowUpIconLightClassic, ArrowUpIconRegular as ArrowUpIconRegularClassic, ArrowUpIconSolid as ArrowUpIconSolidClassic, ArrowUpIconThin as ArrowUpIconThinClassic } from "../static/classic/a.js";
import { ArrowUpIconDefault as ArrowUpIconDefaultDuotone, ArrowUpIconLight as ArrowUpIconLightDuotone, ArrowUpIconRegular as ArrowUpIconRegularDuotone, ArrowUpIconThin as ArrowUpIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpIconSolid as ArrowUpIconSolidEtch } from "../static/etch/a.js";
import { ArrowUpIconThin as ArrowUpIconThinGraphite } from "../static/graphite/a.js";
import { ArrowUpIconDuoRegular as ArrowUpIconDuoRegularJelly, ArrowUpIconFillRegular as ArrowUpIconFillRegularJelly, ArrowUpIconRegular as ArrowUpIconRegularJelly } from "../static/jelly/a.js";
import { ArrowUpIconSolid as ArrowUpIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowUpIconDuoSolid as ArrowUpIconDuoSolidNotdog, ArrowUpIconSolid as ArrowUpIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowUpIconRegular as ArrowUpIconRegularPixel } from "../static/pixel/a.js";
import { ArrowUpIconLight as ArrowUpIconLightSharp, ArrowUpIconRegular as ArrowUpIconRegularSharp, ArrowUpIconSolid as ArrowUpIconSolidSharp, ArrowUpIconThin as ArrowUpIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpIconLight as ArrowUpIconLightSharpDuotone, ArrowUpIconRegular as ArrowUpIconRegularSharpDuotone, ArrowUpIconSolid as ArrowUpIconSolidSharpDuotone, ArrowUpIconThin as ArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowUpIconDuoRegular as ArrowUpIconDuoRegularSlab, ArrowUpIconPressDuoRegular as ArrowUpIconPressDuoRegularSlab, ArrowUpIconPressRegular as ArrowUpIconPressRegularSlab, ArrowUpIconRegular as ArrowUpIconRegularSlab } from "../static/slab/a.js";
import { ArrowUpIconLight as ArrowUpIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowUpIconDuoSemibold as ArrowUpIconDuoSemiboldUtility, ArrowUpIconFillSemibold as ArrowUpIconFillSemiboldUtility, ArrowUpIconSemibold as ArrowUpIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowUpIconSolid as ArrowUpIconSolidVellum } from "../static/vellum/a.js";
import { ArrowUpIconSemibold as ArrowUpIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowUpIconRegularChisel,
  },
  "classic": {
    "light": ArrowUpIconLightClassic,
    "regular": ArrowUpIconRegularClassic,
    "solid": ArrowUpIconSolidClassic,
    "thin": ArrowUpIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpIconDefaultDuotone,
    "light": ArrowUpIconLightDuotone,
    "regular": ArrowUpIconRegularDuotone,
    "thin": ArrowUpIconThinDuotone,
  },
  "etch": {
    "solid": ArrowUpIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowUpIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowUpIconDuoRegularJelly,
    "fill-regular": ArrowUpIconFillRegularJelly,
    "regular": ArrowUpIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowUpIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowUpIconDuoSolidNotdog,
    "solid": ArrowUpIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowUpIconRegularPixel,
  },
  "sharp": {
    "light": ArrowUpIconLightSharp,
    "regular": ArrowUpIconRegularSharp,
    "solid": ArrowUpIconSolidSharp,
    "thin": ArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpIconLightSharpDuotone,
    "regular": ArrowUpIconRegularSharpDuotone,
    "solid": ArrowUpIconSolidSharpDuotone,
    "thin": ArrowUpIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowUpIconDuoRegularSlab,
    "press-duo-regular": ArrowUpIconPressDuoRegularSlab,
    "press-regular": ArrowUpIconPressRegularSlab,
    "regular": ArrowUpIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowUpIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowUpIconDuoSemiboldUtility,
    "fill-semibold": ArrowUpIconFillSemiboldUtility,
    "semibold": ArrowUpIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowUpIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowUpIconSemiboldWhiteboard,
  },
};

export const ArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
