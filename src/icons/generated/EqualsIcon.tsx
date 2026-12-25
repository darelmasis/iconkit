import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EqualsIconRegular as EqualsIconRegularChisel } from "../static/chisel/e.js";
import { EqualsIconLight as EqualsIconLightClassic, EqualsIconRegular as EqualsIconRegularClassic, EqualsIconSolid as EqualsIconSolidClassic, EqualsIconThin as EqualsIconThinClassic } from "../static/classic/e.js";
import { EqualsIconLight as EqualsIconLightDuotone, EqualsIconRegular as EqualsIconRegularDuotone, EqualsIconThin as EqualsIconThinDuotone } from "../static/duotone/e.js";
import { EqualsIconSolid as EqualsIconSolidEtch } from "../static/etch/e.js";
import { EqualsIconThin as EqualsIconThinGraphite } from "../static/graphite/e.js";
import { EqualsIconDuoRegular as EqualsIconDuoRegularJelly, EqualsIconFillRegular as EqualsIconFillRegularJelly, EqualsIconRegular as EqualsIconRegularJelly } from "../static/jelly/e.js";
import { EqualsIconSolid as EqualsIconSolidMosaic } from "../static/mosaic/e.js";
import { EqualsIconDuoSolid as EqualsIconDuoSolidNotdog, EqualsIconSolid as EqualsIconSolidNotdog } from "../static/notdog/e.js";
import { EqualsIconRegular as EqualsIconRegularPixel } from "../static/pixel/e.js";
import { EqualsIconLight as EqualsIconLightSharp, EqualsIconRegular as EqualsIconRegularSharp, EqualsIconSolid as EqualsIconSolidSharp, EqualsIconThin as EqualsIconThinSharp } from "../static/sharp/e.js";
import { EqualsIconLight as EqualsIconLightSharpDuotone, EqualsIconRegular as EqualsIconRegularSharpDuotone, EqualsIconThin as EqualsIconThinSharpDuotone } from "../static/sharp-duotone/e.js";
import { EqualsIconDuoRegular as EqualsIconDuoRegularSlab, EqualsIconPressDuoRegular as EqualsIconPressDuoRegularSlab, EqualsIconPressRegular as EqualsIconPressRegularSlab, EqualsIconRegular as EqualsIconRegularSlab } from "../static/slab/e.js";
import { EqualsIconLight as EqualsIconLightThumbprint } from "../static/thumbprint/e.js";
import { EqualsIconDuoSemibold as EqualsIconDuoSemiboldUtility, EqualsIconFillSemibold as EqualsIconFillSemiboldUtility, EqualsIconSemibold as EqualsIconSemiboldUtility } from "../static/utility/e.js";
import { EqualsIconSolid as EqualsIconSolidVellum } from "../static/vellum/e.js";
import { EqualsIconSemibold as EqualsIconSemiboldWhiteboard } from "../static/whiteboard/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": EqualsIconRegularChisel,
  },
  "classic": {
    "light": EqualsIconLightClassic,
    "regular": EqualsIconRegularClassic,
    "solid": EqualsIconSolidClassic,
    "thin": EqualsIconThinClassic,
  },
  "duotone": {
    "light": EqualsIconLightDuotone,
    "regular": EqualsIconRegularDuotone,
    "thin": EqualsIconThinDuotone,
  },
  "etch": {
    "solid": EqualsIconSolidEtch,
  },
  "graphite": {
    "thin": EqualsIconThinGraphite,
  },
  "jelly": {
    "duo-regular": EqualsIconDuoRegularJelly,
    "fill-regular": EqualsIconFillRegularJelly,
    "regular": EqualsIconRegularJelly,
  },
  "mosaic": {
    "solid": EqualsIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": EqualsIconDuoSolidNotdog,
    "solid": EqualsIconSolidNotdog,
  },
  "pixel": {
    "regular": EqualsIconRegularPixel,
  },
  "sharp": {
    "light": EqualsIconLightSharp,
    "regular": EqualsIconRegularSharp,
    "solid": EqualsIconSolidSharp,
    "thin": EqualsIconThinSharp,
  },
  "sharp-duotone": {
    "light": EqualsIconLightSharpDuotone,
    "regular": EqualsIconRegularSharpDuotone,
    "thin": EqualsIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": EqualsIconDuoRegularSlab,
    "press-duo-regular": EqualsIconPressDuoRegularSlab,
    "press-regular": EqualsIconPressRegularSlab,
    "regular": EqualsIconRegularSlab,
  },
  "thumbprint": {
    "light": EqualsIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": EqualsIconDuoSemiboldUtility,
    "fill-semibold": EqualsIconFillSemiboldUtility,
    "semibold": EqualsIconSemiboldUtility,
  },
  "vellum": {
    "solid": EqualsIconSolidVellum,
  },
  "whiteboard": {
    "semibold": EqualsIconSemiboldWhiteboard,
  },
};

export const EqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
