import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpFromBracketIconRegular as ArrowUpFromBracketIconRegularChisel } from "../static/chisel/a.js";
import { ArrowUpFromBracketIconLight as ArrowUpFromBracketIconLightClassic, ArrowUpFromBracketIconRegular as ArrowUpFromBracketIconRegularClassic, ArrowUpFromBracketIconSolid as ArrowUpFromBracketIconSolidClassic, ArrowUpFromBracketIconThin as ArrowUpFromBracketIconThinClassic } from "../static/classic/a.js";
import { ArrowUpFromBracketIconDefault as ArrowUpFromBracketIconDefaultDuotone, ArrowUpFromBracketIconLight as ArrowUpFromBracketIconLightDuotone, ArrowUpFromBracketIconRegular as ArrowUpFromBracketIconRegularDuotone, ArrowUpFromBracketIconThin as ArrowUpFromBracketIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpFromBracketIconSolid as ArrowUpFromBracketIconSolidEtch } from "../static/etch/a.js";
import { ArrowUpFromBracketIconThin as ArrowUpFromBracketIconThinGraphite } from "../static/graphite/a.js";
import { ArrowUpFromBracketIconDuoRegular as ArrowUpFromBracketIconDuoRegularJelly, ArrowUpFromBracketIconFillRegular as ArrowUpFromBracketIconFillRegularJelly, ArrowUpFromBracketIconRegular as ArrowUpFromBracketIconRegularJelly } from "../static/jelly/a.js";
import { ArrowUpFromBracketIconSolid as ArrowUpFromBracketIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowUpFromBracketIconDuoSolid as ArrowUpFromBracketIconDuoSolidNotdog, ArrowUpFromBracketIconSolid as ArrowUpFromBracketIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowUpFromBracketIconRegular as ArrowUpFromBracketIconRegularPixel } from "../static/pixel/a.js";
import { ArrowUpFromBracketIconLight as ArrowUpFromBracketIconLightSharp, ArrowUpFromBracketIconRegular as ArrowUpFromBracketIconRegularSharp, ArrowUpFromBracketIconSolid as ArrowUpFromBracketIconSolidSharp, ArrowUpFromBracketIconThin as ArrowUpFromBracketIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpFromBracketIconLight as ArrowUpFromBracketIconLightSharpDuotone, ArrowUpFromBracketIconRegular as ArrowUpFromBracketIconRegularSharpDuotone, ArrowUpFromBracketIconSolid as ArrowUpFromBracketIconSolidSharpDuotone, ArrowUpFromBracketIconThin as ArrowUpFromBracketIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowUpFromBracketIconDuoRegular as ArrowUpFromBracketIconDuoRegularSlab, ArrowUpFromBracketIconPressDuoRegular as ArrowUpFromBracketIconPressDuoRegularSlab, ArrowUpFromBracketIconPressRegular as ArrowUpFromBracketIconPressRegularSlab, ArrowUpFromBracketIconRegular as ArrowUpFromBracketIconRegularSlab } from "../static/slab/a.js";
import { ArrowUpFromBracketIconLight as ArrowUpFromBracketIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowUpFromBracketIconDuoSemibold as ArrowUpFromBracketIconDuoSemiboldUtility, ArrowUpFromBracketIconFillSemibold as ArrowUpFromBracketIconFillSemiboldUtility, ArrowUpFromBracketIconSemibold as ArrowUpFromBracketIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowUpFromBracketIconSolid as ArrowUpFromBracketIconSolidVellum } from "../static/vellum/a.js";
import { ArrowUpFromBracketIconSemibold as ArrowUpFromBracketIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowUpFromBracketIconRegularChisel,
  },
  "classic": {
    "light": ArrowUpFromBracketIconLightClassic,
    "regular": ArrowUpFromBracketIconRegularClassic,
    "solid": ArrowUpFromBracketIconSolidClassic,
    "thin": ArrowUpFromBracketIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpFromBracketIconDefaultDuotone,
    "light": ArrowUpFromBracketIconLightDuotone,
    "regular": ArrowUpFromBracketIconRegularDuotone,
    "thin": ArrowUpFromBracketIconThinDuotone,
  },
  "etch": {
    "solid": ArrowUpFromBracketIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowUpFromBracketIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowUpFromBracketIconDuoRegularJelly,
    "fill-regular": ArrowUpFromBracketIconFillRegularJelly,
    "regular": ArrowUpFromBracketIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowUpFromBracketIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowUpFromBracketIconDuoSolidNotdog,
    "solid": ArrowUpFromBracketIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowUpFromBracketIconRegularPixel,
  },
  "sharp": {
    "light": ArrowUpFromBracketIconLightSharp,
    "regular": ArrowUpFromBracketIconRegularSharp,
    "solid": ArrowUpFromBracketIconSolidSharp,
    "thin": ArrowUpFromBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpFromBracketIconLightSharpDuotone,
    "regular": ArrowUpFromBracketIconRegularSharpDuotone,
    "solid": ArrowUpFromBracketIconSolidSharpDuotone,
    "thin": ArrowUpFromBracketIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowUpFromBracketIconDuoRegularSlab,
    "press-duo-regular": ArrowUpFromBracketIconPressDuoRegularSlab,
    "press-regular": ArrowUpFromBracketIconPressRegularSlab,
    "regular": ArrowUpFromBracketIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowUpFromBracketIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowUpFromBracketIconDuoSemiboldUtility,
    "fill-semibold": ArrowUpFromBracketIconFillSemiboldUtility,
    "semibold": ArrowUpFromBracketIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowUpFromBracketIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowUpFromBracketIconSemiboldWhiteboard,
  },
};

export const ArrowUpFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
