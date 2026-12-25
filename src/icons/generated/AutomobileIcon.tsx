import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AutomobileIconRegular as AutomobileIconRegularChisel } from "../static/chisel/a.js";
import { AutomobileIconLight as AutomobileIconLightClassic, AutomobileIconRegular as AutomobileIconRegularClassic, AutomobileIconSolid as AutomobileIconSolidClassic, AutomobileIconThin as AutomobileIconThinClassic } from "../static/classic/a.js";
import { AutomobileIconDefault as AutomobileIconDefaultDuotone, AutomobileIconLight as AutomobileIconLightDuotone, AutomobileIconRegular as AutomobileIconRegularDuotone, AutomobileIconThin as AutomobileIconThinDuotone } from "../static/duotone/a.js";
import { AutomobileIconSolid as AutomobileIconSolidEtch } from "../static/etch/a.js";
import { AutomobileIconThin as AutomobileIconThinGraphite } from "../static/graphite/a.js";
import { AutomobileIconDuoRegular as AutomobileIconDuoRegularJelly, AutomobileIconFillRegular as AutomobileIconFillRegularJelly, AutomobileIconRegular as AutomobileIconRegularJelly } from "../static/jelly/a.js";
import { AutomobileIconSolid as AutomobileIconSolidMosaic } from "../static/mosaic/a.js";
import { AutomobileIconDuoSolid as AutomobileIconDuoSolidNotdog, AutomobileIconSolid as AutomobileIconSolidNotdog } from "../static/notdog/a.js";
import { AutomobileIconRegular as AutomobileIconRegularPixel } from "../static/pixel/a.js";
import { AutomobileIconLight as AutomobileIconLightSharp, AutomobileIconRegular as AutomobileIconRegularSharp, AutomobileIconSolid as AutomobileIconSolidSharp, AutomobileIconThin as AutomobileIconThinSharp } from "../static/sharp/a.js";
import { AutomobileIconLight as AutomobileIconLightSharpDuotone, AutomobileIconRegular as AutomobileIconRegularSharpDuotone, AutomobileIconSolid as AutomobileIconSolidSharpDuotone, AutomobileIconThin as AutomobileIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AutomobileIconDuoRegular as AutomobileIconDuoRegularSlab, AutomobileIconPressDuoRegular as AutomobileIconPressDuoRegularSlab, AutomobileIconPressRegular as AutomobileIconPressRegularSlab, AutomobileIconRegular as AutomobileIconRegularSlab } from "../static/slab/a.js";
import { AutomobileIconLight as AutomobileIconLightThumbprint } from "../static/thumbprint/a.js";
import { AutomobileIconDuoSemibold as AutomobileIconDuoSemiboldUtility, AutomobileIconFillSemibold as AutomobileIconFillSemiboldUtility, AutomobileIconSemibold as AutomobileIconSemiboldUtility } from "../static/utility/a.js";
import { AutomobileIconSolid as AutomobileIconSolidVellum } from "../static/vellum/a.js";
import { AutomobileIconSemibold as AutomobileIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": AutomobileIconRegularChisel,
  },
  "classic": {
    "light": AutomobileIconLightClassic,
    "regular": AutomobileIconRegularClassic,
    "solid": AutomobileIconSolidClassic,
    "thin": AutomobileIconThinClassic,
  },
  "duotone": {
    "default": AutomobileIconDefaultDuotone,
    "light": AutomobileIconLightDuotone,
    "regular": AutomobileIconRegularDuotone,
    "thin": AutomobileIconThinDuotone,
  },
  "etch": {
    "solid": AutomobileIconSolidEtch,
  },
  "graphite": {
    "thin": AutomobileIconThinGraphite,
  },
  "jelly": {
    "duo-regular": AutomobileIconDuoRegularJelly,
    "fill-regular": AutomobileIconFillRegularJelly,
    "regular": AutomobileIconRegularJelly,
  },
  "mosaic": {
    "solid": AutomobileIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": AutomobileIconDuoSolidNotdog,
    "solid": AutomobileIconSolidNotdog,
  },
  "pixel": {
    "regular": AutomobileIconRegularPixel,
  },
  "sharp": {
    "light": AutomobileIconLightSharp,
    "regular": AutomobileIconRegularSharp,
    "solid": AutomobileIconSolidSharp,
    "thin": AutomobileIconThinSharp,
  },
  "sharp-duotone": {
    "light": AutomobileIconLightSharpDuotone,
    "regular": AutomobileIconRegularSharpDuotone,
    "solid": AutomobileIconSolidSharpDuotone,
    "thin": AutomobileIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": AutomobileIconDuoRegularSlab,
    "press-duo-regular": AutomobileIconPressDuoRegularSlab,
    "press-regular": AutomobileIconPressRegularSlab,
    "regular": AutomobileIconRegularSlab,
  },
  "thumbprint": {
    "light": AutomobileIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": AutomobileIconDuoSemiboldUtility,
    "fill-semibold": AutomobileIconFillSemiboldUtility,
    "semibold": AutomobileIconSemiboldUtility,
  },
  "vellum": {
    "solid": AutomobileIconSolidVellum,
  },
  "whiteboard": {
    "semibold": AutomobileIconSemiboldWhiteboard,
  },
};

export const AutomobileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
