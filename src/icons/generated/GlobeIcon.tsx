import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlobeIconRegular as GlobeIconRegularChisel } from "../static/chisel/g.js";
import { GlobeIconLight as GlobeIconLightClassic, GlobeIconRegular as GlobeIconRegularClassic, GlobeIconSolid as GlobeIconSolidClassic, GlobeIconThin as GlobeIconThinClassic } from "../static/classic/g.js";
import { GlobeIconDefault as GlobeIconDefaultDuotone, GlobeIconLight as GlobeIconLightDuotone, GlobeIconRegular as GlobeIconRegularDuotone, GlobeIconThin as GlobeIconThinDuotone } from "../static/duotone/g.js";
import { GlobeIconSolid as GlobeIconSolidEtch } from "../static/etch/g.js";
import { GlobeIconThin as GlobeIconThinGraphite } from "../static/graphite/g.js";
import { GlobeIconDuoRegular as GlobeIconDuoRegularJelly, GlobeIconFillRegular as GlobeIconFillRegularJelly, GlobeIconRegular as GlobeIconRegularJelly } from "../static/jelly/g.js";
import { GlobeIconSolid as GlobeIconSolidMosaic } from "../static/mosaic/g.js";
import { GlobeIconDuoSolid as GlobeIconDuoSolidNotdog, GlobeIconSolid as GlobeIconSolidNotdog } from "../static/notdog/g.js";
import { GlobeIconRegular as GlobeIconRegularPixel } from "../static/pixel/g.js";
import { GlobeIconLight as GlobeIconLightSharp, GlobeIconRegular as GlobeIconRegularSharp, GlobeIconSolid as GlobeIconSolidSharp, GlobeIconThin as GlobeIconThinSharp } from "../static/sharp/g.js";
import { GlobeIconLight as GlobeIconLightSharpDuotone, GlobeIconRegular as GlobeIconRegularSharpDuotone, GlobeIconSolid as GlobeIconSolidSharpDuotone, GlobeIconThin as GlobeIconThinSharpDuotone } from "../static/sharp-duotone/g.js";
import { GlobeIconDuoRegular as GlobeIconDuoRegularSlab, GlobeIconPressDuoRegular as GlobeIconPressDuoRegularSlab, GlobeIconPressRegular as GlobeIconPressRegularSlab, GlobeIconRegular as GlobeIconRegularSlab } from "../static/slab/g.js";
import { GlobeIconLight as GlobeIconLightThumbprint } from "../static/thumbprint/g.js";
import { GlobeIconDuoSemibold as GlobeIconDuoSemiboldUtility, GlobeIconFillSemibold as GlobeIconFillSemiboldUtility, GlobeIconSemibold as GlobeIconSemiboldUtility } from "../static/utility/g.js";
import { GlobeIconSolid as GlobeIconSolidVellum } from "../static/vellum/g.js";
import { GlobeIconSemibold as GlobeIconSemiboldWhiteboard } from "../static/whiteboard/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": GlobeIconRegularChisel,
  },
  "classic": {
    "light": GlobeIconLightClassic,
    "regular": GlobeIconRegularClassic,
    "solid": GlobeIconSolidClassic,
    "thin": GlobeIconThinClassic,
  },
  "duotone": {
    "default": GlobeIconDefaultDuotone,
    "light": GlobeIconLightDuotone,
    "regular": GlobeIconRegularDuotone,
    "thin": GlobeIconThinDuotone,
  },
  "etch": {
    "solid": GlobeIconSolidEtch,
  },
  "graphite": {
    "thin": GlobeIconThinGraphite,
  },
  "jelly": {
    "duo-regular": GlobeIconDuoRegularJelly,
    "fill-regular": GlobeIconFillRegularJelly,
    "regular": GlobeIconRegularJelly,
  },
  "mosaic": {
    "solid": GlobeIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": GlobeIconDuoSolidNotdog,
    "solid": GlobeIconSolidNotdog,
  },
  "pixel": {
    "regular": GlobeIconRegularPixel,
  },
  "sharp": {
    "light": GlobeIconLightSharp,
    "regular": GlobeIconRegularSharp,
    "solid": GlobeIconSolidSharp,
    "thin": GlobeIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlobeIconLightSharpDuotone,
    "regular": GlobeIconRegularSharpDuotone,
    "solid": GlobeIconSolidSharpDuotone,
    "thin": GlobeIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": GlobeIconDuoRegularSlab,
    "press-duo-regular": GlobeIconPressDuoRegularSlab,
    "press-regular": GlobeIconPressRegularSlab,
    "regular": GlobeIconRegularSlab,
  },
  "thumbprint": {
    "light": GlobeIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": GlobeIconDuoSemiboldUtility,
    "fill-semibold": GlobeIconFillSemiboldUtility,
    "semibold": GlobeIconSemiboldUtility,
  },
  "vellum": {
    "solid": GlobeIconSolidVellum,
  },
  "whiteboard": {
    "semibold": GlobeIconSemiboldWhiteboard,
  },
};

export const GlobeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
