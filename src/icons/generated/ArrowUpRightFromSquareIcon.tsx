import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpRightFromSquareIconRegular as ArrowUpRightFromSquareIconRegularChisel } from "../static/chisel/a.js";
import { ArrowUpRightFromSquareIconLight as ArrowUpRightFromSquareIconLightClassic, ArrowUpRightFromSquareIconRegular as ArrowUpRightFromSquareIconRegularClassic, ArrowUpRightFromSquareIconSolid as ArrowUpRightFromSquareIconSolidClassic, ArrowUpRightFromSquareIconThin as ArrowUpRightFromSquareIconThinClassic } from "../static/classic/a.js";
import { ArrowUpRightFromSquareIconDefault as ArrowUpRightFromSquareIconDefaultDuotone, ArrowUpRightFromSquareIconLight as ArrowUpRightFromSquareIconLightDuotone, ArrowUpRightFromSquareIconRegular as ArrowUpRightFromSquareIconRegularDuotone, ArrowUpRightFromSquareIconThin as ArrowUpRightFromSquareIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpRightFromSquareIconSolid as ArrowUpRightFromSquareIconSolidEtch } from "../static/etch/a.js";
import { ArrowUpRightFromSquareIconThin as ArrowUpRightFromSquareIconThinGraphite } from "../static/graphite/a.js";
import { ArrowUpRightFromSquareIconDuoRegular as ArrowUpRightFromSquareIconDuoRegularJelly, ArrowUpRightFromSquareIconFillRegular as ArrowUpRightFromSquareIconFillRegularJelly, ArrowUpRightFromSquareIconRegular as ArrowUpRightFromSquareIconRegularJelly } from "../static/jelly/a.js";
import { ArrowUpRightFromSquareIconSolid as ArrowUpRightFromSquareIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowUpRightFromSquareIconDuoSolid as ArrowUpRightFromSquareIconDuoSolidNotdog, ArrowUpRightFromSquareIconSolid as ArrowUpRightFromSquareIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowUpRightFromSquareIconRegular as ArrowUpRightFromSquareIconRegularPixel } from "../static/pixel/a.js";
import { ArrowUpRightFromSquareIconLight as ArrowUpRightFromSquareIconLightSharp, ArrowUpRightFromSquareIconRegular as ArrowUpRightFromSquareIconRegularSharp, ArrowUpRightFromSquareIconSolid as ArrowUpRightFromSquareIconSolidSharp, ArrowUpRightFromSquareIconThin as ArrowUpRightFromSquareIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpRightFromSquareIconLight as ArrowUpRightFromSquareIconLightSharpDuotone, ArrowUpRightFromSquareIconRegular as ArrowUpRightFromSquareIconRegularSharpDuotone, ArrowUpRightFromSquareIconSolid as ArrowUpRightFromSquareIconSolidSharpDuotone, ArrowUpRightFromSquareIconThin as ArrowUpRightFromSquareIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowUpRightFromSquareIconDuoRegular as ArrowUpRightFromSquareIconDuoRegularSlab, ArrowUpRightFromSquareIconPressDuoRegular as ArrowUpRightFromSquareIconPressDuoRegularSlab, ArrowUpRightFromSquareIconPressRegular as ArrowUpRightFromSquareIconPressRegularSlab, ArrowUpRightFromSquareIconRegular as ArrowUpRightFromSquareIconRegularSlab } from "../static/slab/a.js";
import { ArrowUpRightFromSquareIconLight as ArrowUpRightFromSquareIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowUpRightFromSquareIconDuoSemibold as ArrowUpRightFromSquareIconDuoSemiboldUtility, ArrowUpRightFromSquareIconFillSemibold as ArrowUpRightFromSquareIconFillSemiboldUtility, ArrowUpRightFromSquareIconSemibold as ArrowUpRightFromSquareIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowUpRightFromSquareIconSolid as ArrowUpRightFromSquareIconSolidVellum } from "../static/vellum/a.js";
import { ArrowUpRightFromSquareIconSemibold as ArrowUpRightFromSquareIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowUpRightFromSquareIconRegularChisel,
  },
  "classic": {
    "light": ArrowUpRightFromSquareIconLightClassic,
    "regular": ArrowUpRightFromSquareIconRegularClassic,
    "solid": ArrowUpRightFromSquareIconSolidClassic,
    "thin": ArrowUpRightFromSquareIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpRightFromSquareIconDefaultDuotone,
    "light": ArrowUpRightFromSquareIconLightDuotone,
    "regular": ArrowUpRightFromSquareIconRegularDuotone,
    "thin": ArrowUpRightFromSquareIconThinDuotone,
  },
  "etch": {
    "solid": ArrowUpRightFromSquareIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowUpRightFromSquareIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowUpRightFromSquareIconDuoRegularJelly,
    "fill-regular": ArrowUpRightFromSquareIconFillRegularJelly,
    "regular": ArrowUpRightFromSquareIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowUpRightFromSquareIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowUpRightFromSquareIconDuoSolidNotdog,
    "solid": ArrowUpRightFromSquareIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowUpRightFromSquareIconRegularPixel,
  },
  "sharp": {
    "light": ArrowUpRightFromSquareIconLightSharp,
    "regular": ArrowUpRightFromSquareIconRegularSharp,
    "solid": ArrowUpRightFromSquareIconSolidSharp,
    "thin": ArrowUpRightFromSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpRightFromSquareIconLightSharpDuotone,
    "regular": ArrowUpRightFromSquareIconRegularSharpDuotone,
    "solid": ArrowUpRightFromSquareIconSolidSharpDuotone,
    "thin": ArrowUpRightFromSquareIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowUpRightFromSquareIconDuoRegularSlab,
    "press-duo-regular": ArrowUpRightFromSquareIconPressDuoRegularSlab,
    "press-regular": ArrowUpRightFromSquareIconPressRegularSlab,
    "regular": ArrowUpRightFromSquareIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowUpRightFromSquareIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowUpRightFromSquareIconDuoSemiboldUtility,
    "fill-semibold": ArrowUpRightFromSquareIconFillSemiboldUtility,
    "semibold": ArrowUpRightFromSquareIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowUpRightFromSquareIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowUpRightFromSquareIconSemiboldWhiteboard,
  },
};

export const ArrowUpRightFromSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
