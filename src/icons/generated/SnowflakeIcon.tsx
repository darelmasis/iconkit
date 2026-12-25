import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SnowflakeIconRegular as SnowflakeIconRegularChisel } from "../static/chisel/s.js";
import { SnowflakeIconLight as SnowflakeIconLightClassic, SnowflakeIconRegular as SnowflakeIconRegularClassic, SnowflakeIconSolid as SnowflakeIconSolidClassic, SnowflakeIconThin as SnowflakeIconThinClassic } from "../static/classic/s.js";
import { SnowflakeIconDefault as SnowflakeIconDefaultDuotone, SnowflakeIconLight as SnowflakeIconLightDuotone, SnowflakeIconRegular as SnowflakeIconRegularDuotone, SnowflakeIconThin as SnowflakeIconThinDuotone } from "../static/duotone/s.js";
import { SnowflakeIconSolid as SnowflakeIconSolidEtch } from "../static/etch/s.js";
import { SnowflakeIconThin as SnowflakeIconThinGraphite } from "../static/graphite/s.js";
import { SnowflakeIconDuoRegular as SnowflakeIconDuoRegularJelly, SnowflakeIconFillRegular as SnowflakeIconFillRegularJelly, SnowflakeIconRegular as SnowflakeIconRegularJelly } from "../static/jelly/s.js";
import { SnowflakeIconSolid as SnowflakeIconSolidMosaic } from "../static/mosaic/s.js";
import { SnowflakeIconDuoSolid as SnowflakeIconDuoSolidNotdog, SnowflakeIconSolid as SnowflakeIconSolidNotdog } from "../static/notdog/s.js";
import { SnowflakeIconRegular as SnowflakeIconRegularPixel } from "../static/pixel/s.js";
import { SnowflakeIconLight as SnowflakeIconLightSharp, SnowflakeIconRegular as SnowflakeIconRegularSharp, SnowflakeIconSolid as SnowflakeIconSolidSharp, SnowflakeIconThin as SnowflakeIconThinSharp } from "../static/sharp/s.js";
import { SnowflakeIconLight as SnowflakeIconLightSharpDuotone, SnowflakeIconRegular as SnowflakeIconRegularSharpDuotone, SnowflakeIconSolid as SnowflakeIconSolidSharpDuotone, SnowflakeIconThin as SnowflakeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SnowflakeIconDuoRegular as SnowflakeIconDuoRegularSlab, SnowflakeIconPressDuoRegular as SnowflakeIconPressDuoRegularSlab, SnowflakeIconPressRegular as SnowflakeIconPressRegularSlab, SnowflakeIconRegular as SnowflakeIconRegularSlab } from "../static/slab/s.js";
import { SnowflakeIconLight as SnowflakeIconLightThumbprint } from "../static/thumbprint/s.js";
import { SnowflakeIconDuoSemibold as SnowflakeIconDuoSemiboldUtility, SnowflakeIconFillSemibold as SnowflakeIconFillSemiboldUtility, SnowflakeIconSemibold as SnowflakeIconSemiboldUtility } from "../static/utility/s.js";
import { SnowflakeIconSolid as SnowflakeIconSolidVellum } from "../static/vellum/s.js";
import { SnowflakeIconSemibold as SnowflakeIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": SnowflakeIconRegularChisel,
  },
  "classic": {
    "light": SnowflakeIconLightClassic,
    "regular": SnowflakeIconRegularClassic,
    "solid": SnowflakeIconSolidClassic,
    "thin": SnowflakeIconThinClassic,
  },
  "duotone": {
    "default": SnowflakeIconDefaultDuotone,
    "light": SnowflakeIconLightDuotone,
    "regular": SnowflakeIconRegularDuotone,
    "thin": SnowflakeIconThinDuotone,
  },
  "etch": {
    "solid": SnowflakeIconSolidEtch,
  },
  "graphite": {
    "thin": SnowflakeIconThinGraphite,
  },
  "jelly": {
    "duo-regular": SnowflakeIconDuoRegularJelly,
    "fill-regular": SnowflakeIconFillRegularJelly,
    "regular": SnowflakeIconRegularJelly,
  },
  "mosaic": {
    "solid": SnowflakeIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": SnowflakeIconDuoSolidNotdog,
    "solid": SnowflakeIconSolidNotdog,
  },
  "pixel": {
    "regular": SnowflakeIconRegularPixel,
  },
  "sharp": {
    "light": SnowflakeIconLightSharp,
    "regular": SnowflakeIconRegularSharp,
    "solid": SnowflakeIconSolidSharp,
    "thin": SnowflakeIconThinSharp,
  },
  "sharp-duotone": {
    "light": SnowflakeIconLightSharpDuotone,
    "regular": SnowflakeIconRegularSharpDuotone,
    "solid": SnowflakeIconSolidSharpDuotone,
    "thin": SnowflakeIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": SnowflakeIconDuoRegularSlab,
    "press-duo-regular": SnowflakeIconPressDuoRegularSlab,
    "press-regular": SnowflakeIconPressRegularSlab,
    "regular": SnowflakeIconRegularSlab,
  },
  "thumbprint": {
    "light": SnowflakeIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": SnowflakeIconDuoSemiboldUtility,
    "fill-semibold": SnowflakeIconFillSemiboldUtility,
    "semibold": SnowflakeIconSemiboldUtility,
  },
  "vellum": {
    "solid": SnowflakeIconSolidVellum,
  },
  "whiteboard": {
    "semibold": SnowflakeIconSemiboldWhiteboard,
  },
};

export const SnowflakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
