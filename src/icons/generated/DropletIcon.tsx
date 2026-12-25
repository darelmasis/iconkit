import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DropletIconRegular as DropletIconRegularChisel } from "../static/chisel/d.js";
import { DropletIconLight as DropletIconLightClassic, DropletIconRegular as DropletIconRegularClassic, DropletIconSolid as DropletIconSolidClassic, DropletIconThin as DropletIconThinClassic } from "../static/classic/d.js";
import { DropletIconDefault as DropletIconDefaultDuotone, DropletIconLight as DropletIconLightDuotone, DropletIconRegular as DropletIconRegularDuotone, DropletIconThin as DropletIconThinDuotone } from "../static/duotone/d.js";
import { DropletIconSolid as DropletIconSolidEtch } from "../static/etch/d.js";
import { DropletIconThin as DropletIconThinGraphite } from "../static/graphite/d.js";
import { DropletIconDuoRegular as DropletIconDuoRegularJelly, DropletIconFillRegular as DropletIconFillRegularJelly, DropletIconRegular as DropletIconRegularJelly } from "../static/jelly/d.js";
import { DropletIconSolid as DropletIconSolidMosaic } from "../static/mosaic/d.js";
import { DropletIconDuoSolid as DropletIconDuoSolidNotdog, DropletIconSolid as DropletIconSolidNotdog } from "../static/notdog/d.js";
import { DropletIconRegular as DropletIconRegularPixel } from "../static/pixel/d.js";
import { DropletIconLight as DropletIconLightSharp, DropletIconRegular as DropletIconRegularSharp, DropletIconSolid as DropletIconSolidSharp, DropletIconThin as DropletIconThinSharp } from "../static/sharp/d.js";
import { DropletIconLight as DropletIconLightSharpDuotone, DropletIconRegular as DropletIconRegularSharpDuotone, DropletIconSolid as DropletIconSolidSharpDuotone, DropletIconThin as DropletIconThinSharpDuotone } from "../static/sharp-duotone/d.js";
import { DropletIconDuoRegular as DropletIconDuoRegularSlab, DropletIconPressDuoRegular as DropletIconPressDuoRegularSlab, DropletIconPressRegular as DropletIconPressRegularSlab, DropletIconRegular as DropletIconRegularSlab } from "../static/slab/d.js";
import { DropletIconLight as DropletIconLightThumbprint } from "../static/thumbprint/d.js";
import { DropletIconDuoSemibold as DropletIconDuoSemiboldUtility, DropletIconFillSemibold as DropletIconFillSemiboldUtility, DropletIconSemibold as DropletIconSemiboldUtility } from "../static/utility/d.js";
import { DropletIconSolid as DropletIconSolidVellum } from "../static/vellum/d.js";
import { DropletIconSemibold as DropletIconSemiboldWhiteboard } from "../static/whiteboard/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": DropletIconRegularChisel,
  },
  "classic": {
    "light": DropletIconLightClassic,
    "regular": DropletIconRegularClassic,
    "solid": DropletIconSolidClassic,
    "thin": DropletIconThinClassic,
  },
  "duotone": {
    "default": DropletIconDefaultDuotone,
    "light": DropletIconLightDuotone,
    "regular": DropletIconRegularDuotone,
    "thin": DropletIconThinDuotone,
  },
  "etch": {
    "solid": DropletIconSolidEtch,
  },
  "graphite": {
    "thin": DropletIconThinGraphite,
  },
  "jelly": {
    "duo-regular": DropletIconDuoRegularJelly,
    "fill-regular": DropletIconFillRegularJelly,
    "regular": DropletIconRegularJelly,
  },
  "mosaic": {
    "solid": DropletIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": DropletIconDuoSolidNotdog,
    "solid": DropletIconSolidNotdog,
  },
  "pixel": {
    "regular": DropletIconRegularPixel,
  },
  "sharp": {
    "light": DropletIconLightSharp,
    "regular": DropletIconRegularSharp,
    "solid": DropletIconSolidSharp,
    "thin": DropletIconThinSharp,
  },
  "sharp-duotone": {
    "light": DropletIconLightSharpDuotone,
    "regular": DropletIconRegularSharpDuotone,
    "solid": DropletIconSolidSharpDuotone,
    "thin": DropletIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": DropletIconDuoRegularSlab,
    "press-duo-regular": DropletIconPressDuoRegularSlab,
    "press-regular": DropletIconPressRegularSlab,
    "regular": DropletIconRegularSlab,
  },
  "thumbprint": {
    "light": DropletIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": DropletIconDuoSemiboldUtility,
    "fill-semibold": DropletIconFillSemiboldUtility,
    "semibold": DropletIconSemiboldUtility,
  },
  "vellum": {
    "solid": DropletIconSolidVellum,
  },
  "whiteboard": {
    "semibold": DropletIconSemiboldWhiteboard,
  },
};

export const DropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
