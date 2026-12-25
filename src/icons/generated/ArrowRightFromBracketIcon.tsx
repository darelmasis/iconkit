import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRightFromBracketIconRegular as ArrowRightFromBracketIconRegularChisel } from "../static/chisel/a.js";
import { ArrowRightFromBracketIconLight as ArrowRightFromBracketIconLightClassic, ArrowRightFromBracketIconRegular as ArrowRightFromBracketIconRegularClassic, ArrowRightFromBracketIconSolid as ArrowRightFromBracketIconSolidClassic, ArrowRightFromBracketIconThin as ArrowRightFromBracketIconThinClassic } from "../static/classic/a.js";
import { ArrowRightFromBracketIconDefault as ArrowRightFromBracketIconDefaultDuotone, ArrowRightFromBracketIconLight as ArrowRightFromBracketIconLightDuotone, ArrowRightFromBracketIconRegular as ArrowRightFromBracketIconRegularDuotone, ArrowRightFromBracketIconThin as ArrowRightFromBracketIconThinDuotone } from "../static/duotone/a.js";
import { ArrowRightFromBracketIconSolid as ArrowRightFromBracketIconSolidEtch } from "../static/etch/a.js";
import { ArrowRightFromBracketIconThin as ArrowRightFromBracketIconThinGraphite } from "../static/graphite/a.js";
import { ArrowRightFromBracketIconDuoRegular as ArrowRightFromBracketIconDuoRegularJelly, ArrowRightFromBracketIconFillRegular as ArrowRightFromBracketIconFillRegularJelly, ArrowRightFromBracketIconRegular as ArrowRightFromBracketIconRegularJelly } from "../static/jelly/a.js";
import { ArrowRightFromBracketIconSolid as ArrowRightFromBracketIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowRightFromBracketIconDuoSolid as ArrowRightFromBracketIconDuoSolidNotdog, ArrowRightFromBracketIconSolid as ArrowRightFromBracketIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowRightFromBracketIconRegular as ArrowRightFromBracketIconRegularPixel } from "../static/pixel/a.js";
import { ArrowRightFromBracketIconLight as ArrowRightFromBracketIconLightSharp, ArrowRightFromBracketIconRegular as ArrowRightFromBracketIconRegularSharp, ArrowRightFromBracketIconSolid as ArrowRightFromBracketIconSolidSharp, ArrowRightFromBracketIconThin as ArrowRightFromBracketIconThinSharp } from "../static/sharp/a.js";
import { ArrowRightFromBracketIconLight as ArrowRightFromBracketIconLightSharpDuotone, ArrowRightFromBracketIconRegular as ArrowRightFromBracketIconRegularSharpDuotone, ArrowRightFromBracketIconSolid as ArrowRightFromBracketIconSolidSharpDuotone, ArrowRightFromBracketIconThin as ArrowRightFromBracketIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowRightFromBracketIconDuoRegular as ArrowRightFromBracketIconDuoRegularSlab, ArrowRightFromBracketIconPressDuoRegular as ArrowRightFromBracketIconPressDuoRegularSlab, ArrowRightFromBracketIconPressRegular as ArrowRightFromBracketIconPressRegularSlab, ArrowRightFromBracketIconRegular as ArrowRightFromBracketIconRegularSlab } from "../static/slab/a.js";
import { ArrowRightFromBracketIconLight as ArrowRightFromBracketIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowRightFromBracketIconDuoSemibold as ArrowRightFromBracketIconDuoSemiboldUtility, ArrowRightFromBracketIconFillSemibold as ArrowRightFromBracketIconFillSemiboldUtility, ArrowRightFromBracketIconSemibold as ArrowRightFromBracketIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowRightFromBracketIconSolid as ArrowRightFromBracketIconSolidVellum } from "../static/vellum/a.js";
import { ArrowRightFromBracketIconSemibold as ArrowRightFromBracketIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowRightFromBracketIconRegularChisel,
  },
  "classic": {
    "light": ArrowRightFromBracketIconLightClassic,
    "regular": ArrowRightFromBracketIconRegularClassic,
    "solid": ArrowRightFromBracketIconSolidClassic,
    "thin": ArrowRightFromBracketIconThinClassic,
  },
  "duotone": {
    "default": ArrowRightFromBracketIconDefaultDuotone,
    "light": ArrowRightFromBracketIconLightDuotone,
    "regular": ArrowRightFromBracketIconRegularDuotone,
    "thin": ArrowRightFromBracketIconThinDuotone,
  },
  "etch": {
    "solid": ArrowRightFromBracketIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowRightFromBracketIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowRightFromBracketIconDuoRegularJelly,
    "fill-regular": ArrowRightFromBracketIconFillRegularJelly,
    "regular": ArrowRightFromBracketIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowRightFromBracketIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowRightFromBracketIconDuoSolidNotdog,
    "solid": ArrowRightFromBracketIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowRightFromBracketIconRegularPixel,
  },
  "sharp": {
    "light": ArrowRightFromBracketIconLightSharp,
    "regular": ArrowRightFromBracketIconRegularSharp,
    "solid": ArrowRightFromBracketIconSolidSharp,
    "thin": ArrowRightFromBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRightFromBracketIconLightSharpDuotone,
    "regular": ArrowRightFromBracketIconRegularSharpDuotone,
    "solid": ArrowRightFromBracketIconSolidSharpDuotone,
    "thin": ArrowRightFromBracketIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowRightFromBracketIconDuoRegularSlab,
    "press-duo-regular": ArrowRightFromBracketIconPressDuoRegularSlab,
    "press-regular": ArrowRightFromBracketIconPressRegularSlab,
    "regular": ArrowRightFromBracketIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowRightFromBracketIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowRightFromBracketIconDuoSemiboldUtility,
    "fill-semibold": ArrowRightFromBracketIconFillSemiboldUtility,
    "semibold": ArrowRightFromBracketIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowRightFromBracketIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowRightFromBracketIconSemiboldWhiteboard,
  },
};

export const ArrowRightFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
