import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NotdefIconRegular as NotdefIconRegularChisel } from "../static/chisel/n.js";
import { NotdefIconLight as NotdefIconLightClassic, NotdefIconRegular as NotdefIconRegularClassic, NotdefIconSolid as NotdefIconSolidClassic, NotdefIconThin as NotdefIconThinClassic } from "../static/classic/n.js";
import { NotdefIconDefault as NotdefIconDefaultDuotone, NotdefIconLight as NotdefIconLightDuotone, NotdefIconRegular as NotdefIconRegularDuotone, NotdefIconThin as NotdefIconThinDuotone } from "../static/duotone/n.js";
import { NotdefIconSolid as NotdefIconSolidEtch } from "../static/etch/n.js";
import { NotdefIconThin as NotdefIconThinGraphite } from "../static/graphite/n.js";
import { NotdefIconDuoRegular as NotdefIconDuoRegularJelly, NotdefIconFillRegular as NotdefIconFillRegularJelly, NotdefIconRegular as NotdefIconRegularJelly } from "../static/jelly/n.js";
import { NotdefIconSolid as NotdefIconSolidMosaic } from "../static/mosaic/n.js";
import { NotdefIconDuoSolid as NotdefIconDuoSolidNotdog, NotdefIconSolid as NotdefIconSolidNotdog } from "../static/notdog/n.js";
import { NotdefIconRegular as NotdefIconRegularPixel } from "../static/pixel/n.js";
import { NotdefIconLight as NotdefIconLightSharp, NotdefIconRegular as NotdefIconRegularSharp, NotdefIconSolid as NotdefIconSolidSharp, NotdefIconThin as NotdefIconThinSharp } from "../static/sharp/n.js";
import { NotdefIconLight as NotdefIconLightSharpDuotone, NotdefIconRegular as NotdefIconRegularSharpDuotone, NotdefIconSolid as NotdefIconSolidSharpDuotone, NotdefIconThin as NotdefIconThinSharpDuotone } from "../static/sharp-duotone/n.js";
import { NotdefIconDuoRegular as NotdefIconDuoRegularSlab, NotdefIconPressDuoRegular as NotdefIconPressDuoRegularSlab, NotdefIconPressRegular as NotdefIconPressRegularSlab, NotdefIconRegular as NotdefIconRegularSlab } from "../static/slab/n.js";
import { NotdefIconLight as NotdefIconLightThumbprint } from "../static/thumbprint/n.js";
import { NotdefIconDuoSemibold as NotdefIconDuoSemiboldUtility, NotdefIconFillSemibold as NotdefIconFillSemiboldUtility, NotdefIconSemibold as NotdefIconSemiboldUtility } from "../static/utility/n.js";
import { NotdefIconSolid as NotdefIconSolidVellum } from "../static/vellum/n.js";
import { NotdefIconSemibold as NotdefIconSemiboldWhiteboard } from "../static/whiteboard/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": NotdefIconRegularChisel,
  },
  "classic": {
    "light": NotdefIconLightClassic,
    "regular": NotdefIconRegularClassic,
    "solid": NotdefIconSolidClassic,
    "thin": NotdefIconThinClassic,
  },
  "duotone": {
    "default": NotdefIconDefaultDuotone,
    "light": NotdefIconLightDuotone,
    "regular": NotdefIconRegularDuotone,
    "thin": NotdefIconThinDuotone,
  },
  "etch": {
    "solid": NotdefIconSolidEtch,
  },
  "graphite": {
    "thin": NotdefIconThinGraphite,
  },
  "jelly": {
    "duo-regular": NotdefIconDuoRegularJelly,
    "fill-regular": NotdefIconFillRegularJelly,
    "regular": NotdefIconRegularJelly,
  },
  "mosaic": {
    "solid": NotdefIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": NotdefIconDuoSolidNotdog,
    "solid": NotdefIconSolidNotdog,
  },
  "pixel": {
    "regular": NotdefIconRegularPixel,
  },
  "sharp": {
    "light": NotdefIconLightSharp,
    "regular": NotdefIconRegularSharp,
    "solid": NotdefIconSolidSharp,
    "thin": NotdefIconThinSharp,
  },
  "sharp-duotone": {
    "light": NotdefIconLightSharpDuotone,
    "regular": NotdefIconRegularSharpDuotone,
    "solid": NotdefIconSolidSharpDuotone,
    "thin": NotdefIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": NotdefIconDuoRegularSlab,
    "press-duo-regular": NotdefIconPressDuoRegularSlab,
    "press-regular": NotdefIconPressRegularSlab,
    "regular": NotdefIconRegularSlab,
  },
  "thumbprint": {
    "light": NotdefIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": NotdefIconDuoSemiboldUtility,
    "fill-semibold": NotdefIconFillSemiboldUtility,
    "semibold": NotdefIconSemiboldUtility,
  },
  "vellum": {
    "solid": NotdefIconSolidVellum,
  },
  "whiteboard": {
    "semibold": NotdefIconSemiboldWhiteboard,
  },
};

export const NotdefIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
