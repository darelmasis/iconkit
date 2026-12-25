import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BirthdayCakeIconRegular as BirthdayCakeIconRegularChisel } from "../static/chisel/b.js";
import { BirthdayCakeIconLight as BirthdayCakeIconLightClassic, BirthdayCakeIconRegular as BirthdayCakeIconRegularClassic, BirthdayCakeIconSolid as BirthdayCakeIconSolidClassic, BirthdayCakeIconThin as BirthdayCakeIconThinClassic } from "../static/classic/b.js";
import { BirthdayCakeIconDefault as BirthdayCakeIconDefaultDuotone, BirthdayCakeIconLight as BirthdayCakeIconLightDuotone, BirthdayCakeIconRegular as BirthdayCakeIconRegularDuotone, BirthdayCakeIconThin as BirthdayCakeIconThinDuotone } from "../static/duotone/b.js";
import { BirthdayCakeIconSolid as BirthdayCakeIconSolidEtch } from "../static/etch/b.js";
import { BirthdayCakeIconThin as BirthdayCakeIconThinGraphite } from "../static/graphite/b.js";
import { BirthdayCakeIconDuoRegular as BirthdayCakeIconDuoRegularJelly, BirthdayCakeIconFillRegular as BirthdayCakeIconFillRegularJelly, BirthdayCakeIconRegular as BirthdayCakeIconRegularJelly } from "../static/jelly/b.js";
import { BirthdayCakeIconSolid as BirthdayCakeIconSolidMosaic } from "../static/mosaic/b.js";
import { BirthdayCakeIconDuoSolid as BirthdayCakeIconDuoSolidNotdog, BirthdayCakeIconSolid as BirthdayCakeIconSolidNotdog } from "../static/notdog/b.js";
import { BirthdayCakeIconRegular as BirthdayCakeIconRegularPixel } from "../static/pixel/b.js";
import { BirthdayCakeIconLight as BirthdayCakeIconLightSharp, BirthdayCakeIconRegular as BirthdayCakeIconRegularSharp, BirthdayCakeIconSolid as BirthdayCakeIconSolidSharp, BirthdayCakeIconThin as BirthdayCakeIconThinSharp } from "../static/sharp/b.js";
import { BirthdayCakeIconLight as BirthdayCakeIconLightSharpDuotone, BirthdayCakeIconRegular as BirthdayCakeIconRegularSharpDuotone, BirthdayCakeIconSolid as BirthdayCakeIconSolidSharpDuotone, BirthdayCakeIconThin as BirthdayCakeIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BirthdayCakeIconDuoRegular as BirthdayCakeIconDuoRegularSlab, BirthdayCakeIconPressDuoRegular as BirthdayCakeIconPressDuoRegularSlab, BirthdayCakeIconPressRegular as BirthdayCakeIconPressRegularSlab, BirthdayCakeIconRegular as BirthdayCakeIconRegularSlab } from "../static/slab/b.js";
import { BirthdayCakeIconLight as BirthdayCakeIconLightThumbprint } from "../static/thumbprint/b.js";
import { BirthdayCakeIconDuoSemibold as BirthdayCakeIconDuoSemiboldUtility, BirthdayCakeIconFillSemibold as BirthdayCakeIconFillSemiboldUtility, BirthdayCakeIconSemibold as BirthdayCakeIconSemiboldUtility } from "../static/utility/b.js";
import { BirthdayCakeIconSolid as BirthdayCakeIconSolidVellum } from "../static/vellum/b.js";
import { BirthdayCakeIconSemibold as BirthdayCakeIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BirthdayCakeIconRegularChisel,
  },
  "classic": {
    "light": BirthdayCakeIconLightClassic,
    "regular": BirthdayCakeIconRegularClassic,
    "solid": BirthdayCakeIconSolidClassic,
    "thin": BirthdayCakeIconThinClassic,
  },
  "duotone": {
    "default": BirthdayCakeIconDefaultDuotone,
    "light": BirthdayCakeIconLightDuotone,
    "regular": BirthdayCakeIconRegularDuotone,
    "thin": BirthdayCakeIconThinDuotone,
  },
  "etch": {
    "solid": BirthdayCakeIconSolidEtch,
  },
  "graphite": {
    "thin": BirthdayCakeIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BirthdayCakeIconDuoRegularJelly,
    "fill-regular": BirthdayCakeIconFillRegularJelly,
    "regular": BirthdayCakeIconRegularJelly,
  },
  "mosaic": {
    "solid": BirthdayCakeIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BirthdayCakeIconDuoSolidNotdog,
    "solid": BirthdayCakeIconSolidNotdog,
  },
  "pixel": {
    "regular": BirthdayCakeIconRegularPixel,
  },
  "sharp": {
    "light": BirthdayCakeIconLightSharp,
    "regular": BirthdayCakeIconRegularSharp,
    "solid": BirthdayCakeIconSolidSharp,
    "thin": BirthdayCakeIconThinSharp,
  },
  "sharp-duotone": {
    "light": BirthdayCakeIconLightSharpDuotone,
    "regular": BirthdayCakeIconRegularSharpDuotone,
    "solid": BirthdayCakeIconSolidSharpDuotone,
    "thin": BirthdayCakeIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BirthdayCakeIconDuoRegularSlab,
    "press-duo-regular": BirthdayCakeIconPressDuoRegularSlab,
    "press-regular": BirthdayCakeIconPressRegularSlab,
    "regular": BirthdayCakeIconRegularSlab,
  },
  "thumbprint": {
    "light": BirthdayCakeIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BirthdayCakeIconDuoSemiboldUtility,
    "fill-semibold": BirthdayCakeIconFillSemiboldUtility,
    "semibold": BirthdayCakeIconSemiboldUtility,
  },
  "vellum": {
    "solid": BirthdayCakeIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BirthdayCakeIconSemiboldWhiteboard,
  },
};

export const BirthdayCakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
