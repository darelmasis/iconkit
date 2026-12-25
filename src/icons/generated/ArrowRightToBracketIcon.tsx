import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRightToBracketIconRegular as ArrowRightToBracketIconRegularChisel } from "../static/chisel/a.js";
import { ArrowRightToBracketIconLight as ArrowRightToBracketIconLightClassic, ArrowRightToBracketIconRegular as ArrowRightToBracketIconRegularClassic, ArrowRightToBracketIconSolid as ArrowRightToBracketIconSolidClassic, ArrowRightToBracketIconThin as ArrowRightToBracketIconThinClassic } from "../static/classic/a.js";
import { ArrowRightToBracketIconDefault as ArrowRightToBracketIconDefaultDuotone, ArrowRightToBracketIconLight as ArrowRightToBracketIconLightDuotone, ArrowRightToBracketIconRegular as ArrowRightToBracketIconRegularDuotone, ArrowRightToBracketIconThin as ArrowRightToBracketIconThinDuotone } from "../static/duotone/a.js";
import { ArrowRightToBracketIconSolid as ArrowRightToBracketIconSolidEtch } from "../static/etch/a.js";
import { ArrowRightToBracketIconThin as ArrowRightToBracketIconThinGraphite } from "../static/graphite/a.js";
import { ArrowRightToBracketIconDuoRegular as ArrowRightToBracketIconDuoRegularJelly, ArrowRightToBracketIconFillRegular as ArrowRightToBracketIconFillRegularJelly, ArrowRightToBracketIconRegular as ArrowRightToBracketIconRegularJelly } from "../static/jelly/a.js";
import { ArrowRightToBracketIconSolid as ArrowRightToBracketIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowRightToBracketIconDuoSolid as ArrowRightToBracketIconDuoSolidNotdog, ArrowRightToBracketIconSolid as ArrowRightToBracketIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowRightToBracketIconRegular as ArrowRightToBracketIconRegularPixel } from "../static/pixel/a.js";
import { ArrowRightToBracketIconLight as ArrowRightToBracketIconLightSharp, ArrowRightToBracketIconRegular as ArrowRightToBracketIconRegularSharp, ArrowRightToBracketIconSolid as ArrowRightToBracketIconSolidSharp, ArrowRightToBracketIconThin as ArrowRightToBracketIconThinSharp } from "../static/sharp/a.js";
import { ArrowRightToBracketIconLight as ArrowRightToBracketIconLightSharpDuotone, ArrowRightToBracketIconRegular as ArrowRightToBracketIconRegularSharpDuotone, ArrowRightToBracketIconSolid as ArrowRightToBracketIconSolidSharpDuotone, ArrowRightToBracketIconThin as ArrowRightToBracketIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowRightToBracketIconDuoRegular as ArrowRightToBracketIconDuoRegularSlab, ArrowRightToBracketIconPressDuoRegular as ArrowRightToBracketIconPressDuoRegularSlab, ArrowRightToBracketIconPressRegular as ArrowRightToBracketIconPressRegularSlab, ArrowRightToBracketIconRegular as ArrowRightToBracketIconRegularSlab } from "../static/slab/a.js";
import { ArrowRightToBracketIconLight as ArrowRightToBracketIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowRightToBracketIconDuoSemibold as ArrowRightToBracketIconDuoSemiboldUtility, ArrowRightToBracketIconFillSemibold as ArrowRightToBracketIconFillSemiboldUtility, ArrowRightToBracketIconSemibold as ArrowRightToBracketIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowRightToBracketIconSolid as ArrowRightToBracketIconSolidVellum } from "../static/vellum/a.js";
import { ArrowRightToBracketIconSemibold as ArrowRightToBracketIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowRightToBracketIconRegularChisel,
  },
  "classic": {
    "light": ArrowRightToBracketIconLightClassic,
    "regular": ArrowRightToBracketIconRegularClassic,
    "solid": ArrowRightToBracketIconSolidClassic,
    "thin": ArrowRightToBracketIconThinClassic,
  },
  "duotone": {
    "default": ArrowRightToBracketIconDefaultDuotone,
    "light": ArrowRightToBracketIconLightDuotone,
    "regular": ArrowRightToBracketIconRegularDuotone,
    "thin": ArrowRightToBracketIconThinDuotone,
  },
  "etch": {
    "solid": ArrowRightToBracketIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowRightToBracketIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowRightToBracketIconDuoRegularJelly,
    "fill-regular": ArrowRightToBracketIconFillRegularJelly,
    "regular": ArrowRightToBracketIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowRightToBracketIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowRightToBracketIconDuoSolidNotdog,
    "solid": ArrowRightToBracketIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowRightToBracketIconRegularPixel,
  },
  "sharp": {
    "light": ArrowRightToBracketIconLightSharp,
    "regular": ArrowRightToBracketIconRegularSharp,
    "solid": ArrowRightToBracketIconSolidSharp,
    "thin": ArrowRightToBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRightToBracketIconLightSharpDuotone,
    "regular": ArrowRightToBracketIconRegularSharpDuotone,
    "solid": ArrowRightToBracketIconSolidSharpDuotone,
    "thin": ArrowRightToBracketIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowRightToBracketIconDuoRegularSlab,
    "press-duo-regular": ArrowRightToBracketIconPressDuoRegularSlab,
    "press-regular": ArrowRightToBracketIconPressRegularSlab,
    "regular": ArrowRightToBracketIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowRightToBracketIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowRightToBracketIconDuoSemiboldUtility,
    "fill-semibold": ArrowRightToBracketIconFillSemiboldUtility,
    "semibold": ArrowRightToBracketIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowRightToBracketIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowRightToBracketIconSemiboldWhiteboard,
  },
};

export const ArrowRightToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
