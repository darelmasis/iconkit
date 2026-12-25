import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MobileIconRegular as MobileIconRegularChisel } from "../static/chisel/m.js";
import { MobileIconLight as MobileIconLightClassic, MobileIconRegular as MobileIconRegularClassic, MobileIconSolid as MobileIconSolidClassic, MobileIconThin as MobileIconThinClassic } from "../static/classic/m.js";
import { MobileIconDefault as MobileIconDefaultDuotone, MobileIconLight as MobileIconLightDuotone, MobileIconRegular as MobileIconRegularDuotone, MobileIconThin as MobileIconThinDuotone } from "../static/duotone/m.js";
import { MobileIconSolid as MobileIconSolidEtch } from "../static/etch/m.js";
import { MobileIconThin as MobileIconThinGraphite } from "../static/graphite/m.js";
import { MobileIconDuoRegular as MobileIconDuoRegularJelly, MobileIconFillRegular as MobileIconFillRegularJelly, MobileIconRegular as MobileIconRegularJelly } from "../static/jelly/m.js";
import { MobileIconSolid as MobileIconSolidMosaic } from "../static/mosaic/m.js";
import { MobileIconDuoSolid as MobileIconDuoSolidNotdog, MobileIconSolid as MobileIconSolidNotdog } from "../static/notdog/m.js";
import { MobileIconRegular as MobileIconRegularPixel } from "../static/pixel/m.js";
import { MobileIconLight as MobileIconLightSharp, MobileIconRegular as MobileIconRegularSharp, MobileIconSolid as MobileIconSolidSharp, MobileIconThin as MobileIconThinSharp } from "../static/sharp/m.js";
import { MobileIconLight as MobileIconLightSharpDuotone, MobileIconRegular as MobileIconRegularSharpDuotone, MobileIconSolid as MobileIconSolidSharpDuotone, MobileIconThin as MobileIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MobileIconDuoRegular as MobileIconDuoRegularSlab, MobileIconPressDuoRegular as MobileIconPressDuoRegularSlab, MobileIconPressRegular as MobileIconPressRegularSlab, MobileIconRegular as MobileIconRegularSlab } from "../static/slab/m.js";
import { MobileIconLight as MobileIconLightThumbprint } from "../static/thumbprint/m.js";
import { MobileIconDuoSemibold as MobileIconDuoSemiboldUtility, MobileIconFillSemibold as MobileIconFillSemiboldUtility, MobileIconSemibold as MobileIconSemiboldUtility } from "../static/utility/m.js";
import { MobileIconSolid as MobileIconSolidVellum } from "../static/vellum/m.js";
import { MobileIconSemibold as MobileIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": MobileIconRegularChisel,
  },
  "classic": {
    "light": MobileIconLightClassic,
    "regular": MobileIconRegularClassic,
    "solid": MobileIconSolidClassic,
    "thin": MobileIconThinClassic,
  },
  "duotone": {
    "default": MobileIconDefaultDuotone,
    "light": MobileIconLightDuotone,
    "regular": MobileIconRegularDuotone,
    "thin": MobileIconThinDuotone,
  },
  "etch": {
    "solid": MobileIconSolidEtch,
  },
  "graphite": {
    "thin": MobileIconThinGraphite,
  },
  "jelly": {
    "duo-regular": MobileIconDuoRegularJelly,
    "fill-regular": MobileIconFillRegularJelly,
    "regular": MobileIconRegularJelly,
  },
  "mosaic": {
    "solid": MobileIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": MobileIconDuoSolidNotdog,
    "solid": MobileIconSolidNotdog,
  },
  "pixel": {
    "regular": MobileIconRegularPixel,
  },
  "sharp": {
    "light": MobileIconLightSharp,
    "regular": MobileIconRegularSharp,
    "solid": MobileIconSolidSharp,
    "thin": MobileIconThinSharp,
  },
  "sharp-duotone": {
    "light": MobileIconLightSharpDuotone,
    "regular": MobileIconRegularSharpDuotone,
    "solid": MobileIconSolidSharpDuotone,
    "thin": MobileIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": MobileIconDuoRegularSlab,
    "press-duo-regular": MobileIconPressDuoRegularSlab,
    "press-regular": MobileIconPressRegularSlab,
    "regular": MobileIconRegularSlab,
  },
  "thumbprint": {
    "light": MobileIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": MobileIconDuoSemiboldUtility,
    "fill-semibold": MobileIconFillSemiboldUtility,
    "semibold": MobileIconSemiboldUtility,
  },
  "vellum": {
    "solid": MobileIconSolidVellum,
  },
  "whiteboard": {
    "semibold": MobileIconSemiboldWhiteboard,
  },
};

export const MobileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
