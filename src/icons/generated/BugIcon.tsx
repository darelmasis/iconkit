import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BugIconRegular as BugIconRegularChisel } from "../static/chisel/b.js";
import { BugIconLight as BugIconLightClassic, BugIconRegular as BugIconRegularClassic, BugIconSolid as BugIconSolidClassic, BugIconThin as BugIconThinClassic } from "../static/classic/b.js";
import { BugIconDefault as BugIconDefaultDuotone, BugIconLight as BugIconLightDuotone, BugIconRegular as BugIconRegularDuotone, BugIconThin as BugIconThinDuotone } from "../static/duotone/b.js";
import { BugIconSolid as BugIconSolidEtch } from "../static/etch/b.js";
import { BugIconThin as BugIconThinGraphite } from "../static/graphite/b.js";
import { BugIconDuoRegular as BugIconDuoRegularJelly, BugIconFillRegular as BugIconFillRegularJelly, BugIconRegular as BugIconRegularJelly } from "../static/jelly/b.js";
import { BugIconSolid as BugIconSolidMosaic } from "../static/mosaic/b.js";
import { BugIconDuoSolid as BugIconDuoSolidNotdog, BugIconSolid as BugIconSolidNotdog } from "../static/notdog/b.js";
import { BugIconRegular as BugIconRegularPixel } from "../static/pixel/b.js";
import { BugIconLight as BugIconLightSharp, BugIconRegular as BugIconRegularSharp, BugIconSolid as BugIconSolidSharp, BugIconThin as BugIconThinSharp } from "../static/sharp/b.js";
import { BugIconLight as BugIconLightSharpDuotone, BugIconRegular as BugIconRegularSharpDuotone, BugIconSolid as BugIconSolidSharpDuotone, BugIconThin as BugIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BugIconDuoRegular as BugIconDuoRegularSlab, BugIconPressDuoRegular as BugIconPressDuoRegularSlab, BugIconPressRegular as BugIconPressRegularSlab, BugIconRegular as BugIconRegularSlab } from "../static/slab/b.js";
import { BugIconLight as BugIconLightThumbprint } from "../static/thumbprint/b.js";
import { BugIconDuoSemibold as BugIconDuoSemiboldUtility, BugIconFillSemibold as BugIconFillSemiboldUtility, BugIconSemibold as BugIconSemiboldUtility } from "../static/utility/b.js";
import { BugIconSolid as BugIconSolidVellum } from "../static/vellum/b.js";
import { BugIconSemibold as BugIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BugIconRegularChisel,
  },
  "classic": {
    "light": BugIconLightClassic,
    "regular": BugIconRegularClassic,
    "solid": BugIconSolidClassic,
    "thin": BugIconThinClassic,
  },
  "duotone": {
    "default": BugIconDefaultDuotone,
    "light": BugIconLightDuotone,
    "regular": BugIconRegularDuotone,
    "thin": BugIconThinDuotone,
  },
  "etch": {
    "solid": BugIconSolidEtch,
  },
  "graphite": {
    "thin": BugIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BugIconDuoRegularJelly,
    "fill-regular": BugIconFillRegularJelly,
    "regular": BugIconRegularJelly,
  },
  "mosaic": {
    "solid": BugIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BugIconDuoSolidNotdog,
    "solid": BugIconSolidNotdog,
  },
  "pixel": {
    "regular": BugIconRegularPixel,
  },
  "sharp": {
    "light": BugIconLightSharp,
    "regular": BugIconRegularSharp,
    "solid": BugIconSolidSharp,
    "thin": BugIconThinSharp,
  },
  "sharp-duotone": {
    "light": BugIconLightSharpDuotone,
    "regular": BugIconRegularSharpDuotone,
    "solid": BugIconSolidSharpDuotone,
    "thin": BugIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BugIconDuoRegularSlab,
    "press-duo-regular": BugIconPressDuoRegularSlab,
    "press-regular": BugIconPressRegularSlab,
    "regular": BugIconRegularSlab,
  },
  "thumbprint": {
    "light": BugIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BugIconDuoSemiboldUtility,
    "fill-semibold": BugIconFillSemiboldUtility,
    "semibold": BugIconSemiboldUtility,
  },
  "vellum": {
    "solid": BugIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BugIconSemiboldWhiteboard,
  },
};

export const BugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
