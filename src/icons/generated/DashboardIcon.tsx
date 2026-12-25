import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DashboardIconRegular as DashboardIconRegularChisel } from "../static/chisel/d.js";
import { DashboardIconLight as DashboardIconLightClassic, DashboardIconRegular as DashboardIconRegularClassic, DashboardIconSolid as DashboardIconSolidClassic, DashboardIconThin as DashboardIconThinClassic } from "../static/classic/d.js";
import { DashboardIconDefault as DashboardIconDefaultDuotone, DashboardIconLight as DashboardIconLightDuotone, DashboardIconRegular as DashboardIconRegularDuotone, DashboardIconThin as DashboardIconThinDuotone } from "../static/duotone/d.js";
import { DashboardIconSolid as DashboardIconSolidEtch } from "../static/etch/d.js";
import { DashboardIconThin as DashboardIconThinGraphite } from "../static/graphite/d.js";
import { DashboardIconDuoRegular as DashboardIconDuoRegularJelly, DashboardIconFillRegular as DashboardIconFillRegularJelly, DashboardIconRegular as DashboardIconRegularJelly } from "../static/jelly/d.js";
import { DashboardIconSolid as DashboardIconSolidMosaic } from "../static/mosaic/d.js";
import { DashboardIconDuoSolid as DashboardIconDuoSolidNotdog, DashboardIconSolid as DashboardIconSolidNotdog } from "../static/notdog/d.js";
import { DashboardIconRegular as DashboardIconRegularPixel } from "../static/pixel/d.js";
import { DashboardIconLight as DashboardIconLightSharp, DashboardIconRegular as DashboardIconRegularSharp, DashboardIconSolid as DashboardIconSolidSharp, DashboardIconThin as DashboardIconThinSharp } from "../static/sharp/d.js";
import { DashboardIconLight as DashboardIconLightSharpDuotone, DashboardIconRegular as DashboardIconRegularSharpDuotone, DashboardIconSolid as DashboardIconSolidSharpDuotone, DashboardIconThin as DashboardIconThinSharpDuotone } from "../static/sharp-duotone/d.js";
import { DashboardIconDuoRegular as DashboardIconDuoRegularSlab, DashboardIconPressDuoRegular as DashboardIconPressDuoRegularSlab, DashboardIconPressRegular as DashboardIconPressRegularSlab, DashboardIconRegular as DashboardIconRegularSlab } from "../static/slab/d.js";
import { DashboardIconLight as DashboardIconLightThumbprint } from "../static/thumbprint/d.js";
import { DashboardIconDuoSemibold as DashboardIconDuoSemiboldUtility, DashboardIconFillSemibold as DashboardIconFillSemiboldUtility, DashboardIconSemibold as DashboardIconSemiboldUtility } from "../static/utility/d.js";
import { DashboardIconSolid as DashboardIconSolidVellum } from "../static/vellum/d.js";
import { DashboardIconSemibold as DashboardIconSemiboldWhiteboard } from "../static/whiteboard/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": DashboardIconRegularChisel,
  },
  "classic": {
    "light": DashboardIconLightClassic,
    "regular": DashboardIconRegularClassic,
    "solid": DashboardIconSolidClassic,
    "thin": DashboardIconThinClassic,
  },
  "duotone": {
    "default": DashboardIconDefaultDuotone,
    "light": DashboardIconLightDuotone,
    "regular": DashboardIconRegularDuotone,
    "thin": DashboardIconThinDuotone,
  },
  "etch": {
    "solid": DashboardIconSolidEtch,
  },
  "graphite": {
    "thin": DashboardIconThinGraphite,
  },
  "jelly": {
    "duo-regular": DashboardIconDuoRegularJelly,
    "fill-regular": DashboardIconFillRegularJelly,
    "regular": DashboardIconRegularJelly,
  },
  "mosaic": {
    "solid": DashboardIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": DashboardIconDuoSolidNotdog,
    "solid": DashboardIconSolidNotdog,
  },
  "pixel": {
    "regular": DashboardIconRegularPixel,
  },
  "sharp": {
    "light": DashboardIconLightSharp,
    "regular": DashboardIconRegularSharp,
    "solid": DashboardIconSolidSharp,
    "thin": DashboardIconThinSharp,
  },
  "sharp-duotone": {
    "light": DashboardIconLightSharpDuotone,
    "regular": DashboardIconRegularSharpDuotone,
    "solid": DashboardIconSolidSharpDuotone,
    "thin": DashboardIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": DashboardIconDuoRegularSlab,
    "press-duo-regular": DashboardIconPressDuoRegularSlab,
    "press-regular": DashboardIconPressRegularSlab,
    "regular": DashboardIconRegularSlab,
  },
  "thumbprint": {
    "light": DashboardIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": DashboardIconDuoSemiboldUtility,
    "fill-semibold": DashboardIconFillSemiboldUtility,
    "semibold": DashboardIconSemiboldUtility,
  },
  "vellum": {
    "solid": DashboardIconSolidVellum,
  },
  "whiteboard": {
    "semibold": DashboardIconSemiboldWhiteboard,
  },
};

export const DashboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
