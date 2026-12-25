import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlagIconRegular as FlagIconRegularChisel } from "../static/chisel/f.js";
import { FlagIconLight as FlagIconLightClassic, FlagIconRegular as FlagIconRegularClassic, FlagIconSolid as FlagIconSolidClassic, FlagIconThin as FlagIconThinClassic } from "../static/classic/f.js";
import { FlagIconDefault as FlagIconDefaultDuotone, FlagIconLight as FlagIconLightDuotone, FlagIconRegular as FlagIconRegularDuotone, FlagIconThin as FlagIconThinDuotone } from "../static/duotone/f.js";
import { FlagIconSolid as FlagIconSolidEtch } from "../static/etch/f.js";
import { FlagIconThin as FlagIconThinGraphite } from "../static/graphite/f.js";
import { FlagIconDuoRegular as FlagIconDuoRegularJelly, FlagIconFillRegular as FlagIconFillRegularJelly, FlagIconRegular as FlagIconRegularJelly } from "../static/jelly/f.js";
import { FlagIconSolid as FlagIconSolidMosaic } from "../static/mosaic/f.js";
import { FlagIconDuoSolid as FlagIconDuoSolidNotdog, FlagIconSolid as FlagIconSolidNotdog } from "../static/notdog/f.js";
import { FlagIconRegular as FlagIconRegularPixel } from "../static/pixel/f.js";
import { FlagIconLight as FlagIconLightSharp, FlagIconRegular as FlagIconRegularSharp, FlagIconSolid as FlagIconSolidSharp, FlagIconThin as FlagIconThinSharp } from "../static/sharp/f.js";
import { FlagIconLight as FlagIconLightSharpDuotone, FlagIconRegular as FlagIconRegularSharpDuotone, FlagIconSolid as FlagIconSolidSharpDuotone, FlagIconThin as FlagIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FlagIconDuoRegular as FlagIconDuoRegularSlab, FlagIconPressDuoRegular as FlagIconPressDuoRegularSlab, FlagIconPressRegular as FlagIconPressRegularSlab, FlagIconRegular as FlagIconRegularSlab } from "../static/slab/f.js";
import { FlagIconLight as FlagIconLightThumbprint } from "../static/thumbprint/f.js";
import { FlagIconDuoSemibold as FlagIconDuoSemiboldUtility, FlagIconFillSemibold as FlagIconFillSemiboldUtility, FlagIconSemibold as FlagIconSemiboldUtility } from "../static/utility/f.js";
import { FlagIconSolid as FlagIconSolidVellum } from "../static/vellum/f.js";
import { FlagIconSemibold as FlagIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": FlagIconRegularChisel,
  },
  "classic": {
    "light": FlagIconLightClassic,
    "regular": FlagIconRegularClassic,
    "solid": FlagIconSolidClassic,
    "thin": FlagIconThinClassic,
  },
  "duotone": {
    "default": FlagIconDefaultDuotone,
    "light": FlagIconLightDuotone,
    "regular": FlagIconRegularDuotone,
    "thin": FlagIconThinDuotone,
  },
  "etch": {
    "solid": FlagIconSolidEtch,
  },
  "graphite": {
    "thin": FlagIconThinGraphite,
  },
  "jelly": {
    "duo-regular": FlagIconDuoRegularJelly,
    "fill-regular": FlagIconFillRegularJelly,
    "regular": FlagIconRegularJelly,
  },
  "mosaic": {
    "solid": FlagIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": FlagIconDuoSolidNotdog,
    "solid": FlagIconSolidNotdog,
  },
  "pixel": {
    "regular": FlagIconRegularPixel,
  },
  "sharp": {
    "light": FlagIconLightSharp,
    "regular": FlagIconRegularSharp,
    "solid": FlagIconSolidSharp,
    "thin": FlagIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlagIconLightSharpDuotone,
    "regular": FlagIconRegularSharpDuotone,
    "solid": FlagIconSolidSharpDuotone,
    "thin": FlagIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": FlagIconDuoRegularSlab,
    "press-duo-regular": FlagIconPressDuoRegularSlab,
    "press-regular": FlagIconPressRegularSlab,
    "regular": FlagIconRegularSlab,
  },
  "thumbprint": {
    "light": FlagIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": FlagIconDuoSemiboldUtility,
    "fill-semibold": FlagIconFillSemiboldUtility,
    "semibold": FlagIconSemiboldUtility,
  },
  "vellum": {
    "solid": FlagIconSolidVellum,
  },
  "whiteboard": {
    "semibold": FlagIconSemiboldWhiteboard,
  },
};

export const FlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
