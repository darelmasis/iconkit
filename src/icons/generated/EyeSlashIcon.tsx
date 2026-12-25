import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EyeSlashIconRegular as EyeSlashIconRegularChisel } from "../static/chisel/e.js";
import { EyeSlashIconLight as EyeSlashIconLightClassic, EyeSlashIconRegular as EyeSlashIconRegularClassic, EyeSlashIconSolid as EyeSlashIconSolidClassic, EyeSlashIconThin as EyeSlashIconThinClassic } from "../static/classic/e.js";
import { EyeSlashIconDefault as EyeSlashIconDefaultDuotone, EyeSlashIconLight as EyeSlashIconLightDuotone, EyeSlashIconRegular as EyeSlashIconRegularDuotone, EyeSlashIconThin as EyeSlashIconThinDuotone } from "../static/duotone/e.js";
import { EyeSlashIconSolid as EyeSlashIconSolidEtch } from "../static/etch/e.js";
import { EyeSlashIconThin as EyeSlashIconThinGraphite } from "../static/graphite/e.js";
import { EyeSlashIconDuoRegular as EyeSlashIconDuoRegularJelly, EyeSlashIconFillRegular as EyeSlashIconFillRegularJelly, EyeSlashIconRegular as EyeSlashIconRegularJelly } from "../static/jelly/e.js";
import { EyeSlashIconSolid as EyeSlashIconSolidMosaic } from "../static/mosaic/e.js";
import { EyeSlashIconDuoSolid as EyeSlashIconDuoSolidNotdog, EyeSlashIconSolid as EyeSlashIconSolidNotdog } from "../static/notdog/e.js";
import { EyeSlashIconRegular as EyeSlashIconRegularPixel } from "../static/pixel/e.js";
import { EyeSlashIconLight as EyeSlashIconLightSharp, EyeSlashIconRegular as EyeSlashIconRegularSharp, EyeSlashIconSolid as EyeSlashIconSolidSharp, EyeSlashIconThin as EyeSlashIconThinSharp } from "../static/sharp/e.js";
import { EyeSlashIconLight as EyeSlashIconLightSharpDuotone, EyeSlashIconRegular as EyeSlashIconRegularSharpDuotone, EyeSlashIconSolid as EyeSlashIconSolidSharpDuotone, EyeSlashIconThin as EyeSlashIconThinSharpDuotone } from "../static/sharp-duotone/e.js";
import { EyeSlashIconDuoRegular as EyeSlashIconDuoRegularSlab, EyeSlashIconPressDuoRegular as EyeSlashIconPressDuoRegularSlab, EyeSlashIconPressRegular as EyeSlashIconPressRegularSlab, EyeSlashIconRegular as EyeSlashIconRegularSlab } from "../static/slab/e.js";
import { EyeSlashIconLight as EyeSlashIconLightThumbprint } from "../static/thumbprint/e.js";
import { EyeSlashIconDuoSemibold as EyeSlashIconDuoSemiboldUtility, EyeSlashIconFillSemibold as EyeSlashIconFillSemiboldUtility, EyeSlashIconSemibold as EyeSlashIconSemiboldUtility } from "../static/utility/e.js";
import { EyeSlashIconSolid as EyeSlashIconSolidVellum } from "../static/vellum/e.js";
import { EyeSlashIconSemibold as EyeSlashIconSemiboldWhiteboard } from "../static/whiteboard/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": EyeSlashIconRegularChisel,
  },
  "classic": {
    "light": EyeSlashIconLightClassic,
    "regular": EyeSlashIconRegularClassic,
    "solid": EyeSlashIconSolidClassic,
    "thin": EyeSlashIconThinClassic,
  },
  "duotone": {
    "default": EyeSlashIconDefaultDuotone,
    "light": EyeSlashIconLightDuotone,
    "regular": EyeSlashIconRegularDuotone,
    "thin": EyeSlashIconThinDuotone,
  },
  "etch": {
    "solid": EyeSlashIconSolidEtch,
  },
  "graphite": {
    "thin": EyeSlashIconThinGraphite,
  },
  "jelly": {
    "duo-regular": EyeSlashIconDuoRegularJelly,
    "fill-regular": EyeSlashIconFillRegularJelly,
    "regular": EyeSlashIconRegularJelly,
  },
  "mosaic": {
    "solid": EyeSlashIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": EyeSlashIconDuoSolidNotdog,
    "solid": EyeSlashIconSolidNotdog,
  },
  "pixel": {
    "regular": EyeSlashIconRegularPixel,
  },
  "sharp": {
    "light": EyeSlashIconLightSharp,
    "regular": EyeSlashIconRegularSharp,
    "solid": EyeSlashIconSolidSharp,
    "thin": EyeSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": EyeSlashIconLightSharpDuotone,
    "regular": EyeSlashIconRegularSharpDuotone,
    "solid": EyeSlashIconSolidSharpDuotone,
    "thin": EyeSlashIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": EyeSlashIconDuoRegularSlab,
    "press-duo-regular": EyeSlashIconPressDuoRegularSlab,
    "press-regular": EyeSlashIconPressRegularSlab,
    "regular": EyeSlashIconRegularSlab,
  },
  "thumbprint": {
    "light": EyeSlashIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": EyeSlashIconDuoSemiboldUtility,
    "fill-semibold": EyeSlashIconFillSemiboldUtility,
    "semibold": EyeSlashIconSemiboldUtility,
  },
  "vellum": {
    "solid": EyeSlashIconSolidVellum,
  },
  "whiteboard": {
    "semibold": EyeSlashIconSemiboldWhiteboard,
  },
};

export const EyeSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
