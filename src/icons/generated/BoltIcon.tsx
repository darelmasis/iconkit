import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoltIconRegular as BoltIconRegularChisel } from "../static/chisel/b.js";
import { BoltIconLight as BoltIconLightClassic, BoltIconRegular as BoltIconRegularClassic, BoltIconSolid as BoltIconSolidClassic, BoltIconThin as BoltIconThinClassic } from "../static/classic/b.js";
import { BoltIconLight as BoltIconLightDuotone, BoltIconRegular as BoltIconRegularDuotone, BoltIconThin as BoltIconThinDuotone } from "../static/duotone/b.js";
import { BoltIconSolid as BoltIconSolidEtch } from "../static/etch/b.js";
import { BoltIconThin as BoltIconThinGraphite } from "../static/graphite/b.js";
import { BoltIconDuoRegular as BoltIconDuoRegularJelly, BoltIconFillRegular as BoltIconFillRegularJelly, BoltIconRegular as BoltIconRegularJelly } from "../static/jelly/b.js";
import { BoltIconSolid as BoltIconSolidMosaic } from "../static/mosaic/b.js";
import { BoltIconDuoSolid as BoltIconDuoSolidNotdog, BoltIconSolid as BoltIconSolidNotdog } from "../static/notdog/b.js";
import { BoltIconRegular as BoltIconRegularPixel } from "../static/pixel/b.js";
import { BoltIconLight as BoltIconLightSharp, BoltIconRegular as BoltIconRegularSharp, BoltIconSolid as BoltIconSolidSharp, BoltIconThin as BoltIconThinSharp } from "../static/sharp/b.js";
import { BoltIconLight as BoltIconLightSharpDuotone, BoltIconRegular as BoltIconRegularSharpDuotone, BoltIconThin as BoltIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BoltIconDuoRegular as BoltIconDuoRegularSlab, BoltIconPressDuoRegular as BoltIconPressDuoRegularSlab, BoltIconPressRegular as BoltIconPressRegularSlab, BoltIconRegular as BoltIconRegularSlab } from "../static/slab/b.js";
import { BoltIconLight as BoltIconLightThumbprint } from "../static/thumbprint/b.js";
import { BoltIconDuoSemibold as BoltIconDuoSemiboldUtility, BoltIconFillSemibold as BoltIconFillSemiboldUtility, BoltIconSemibold as BoltIconSemiboldUtility } from "../static/utility/b.js";
import { BoltIconSolid as BoltIconSolidVellum } from "../static/vellum/b.js";
import { BoltIconSemibold as BoltIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BoltIconRegularChisel,
  },
  "classic": {
    "light": BoltIconLightClassic,
    "regular": BoltIconRegularClassic,
    "solid": BoltIconSolidClassic,
    "thin": BoltIconThinClassic,
  },
  "duotone": {
    "light": BoltIconLightDuotone,
    "regular": BoltIconRegularDuotone,
    "thin": BoltIconThinDuotone,
  },
  "etch": {
    "solid": BoltIconSolidEtch,
  },
  "graphite": {
    "thin": BoltIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BoltIconDuoRegularJelly,
    "fill-regular": BoltIconFillRegularJelly,
    "regular": BoltIconRegularJelly,
  },
  "mosaic": {
    "solid": BoltIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BoltIconDuoSolidNotdog,
    "solid": BoltIconSolidNotdog,
  },
  "pixel": {
    "regular": BoltIconRegularPixel,
  },
  "sharp": {
    "light": BoltIconLightSharp,
    "regular": BoltIconRegularSharp,
    "solid": BoltIconSolidSharp,
    "thin": BoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoltIconLightSharpDuotone,
    "regular": BoltIconRegularSharpDuotone,
    "thin": BoltIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BoltIconDuoRegularSlab,
    "press-duo-regular": BoltIconPressDuoRegularSlab,
    "press-regular": BoltIconPressRegularSlab,
    "regular": BoltIconRegularSlab,
  },
  "thumbprint": {
    "light": BoltIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BoltIconDuoSemiboldUtility,
    "fill-semibold": BoltIconFillSemiboldUtility,
    "semibold": BoltIconSemiboldUtility,
  },
  "vellum": {
    "solid": BoltIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BoltIconSemiboldWhiteboard,
  },
};

export const BoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
