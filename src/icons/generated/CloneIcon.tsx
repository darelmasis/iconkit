import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloneIconRegular as CloneIconRegularChisel } from "../static/chisel/c.js";
import { CloneIconLight as CloneIconLightClassic, CloneIconRegular as CloneIconRegularClassic, CloneIconSolid as CloneIconSolidClassic, CloneIconThin as CloneIconThinClassic } from "../static/classic/c.js";
import { CloneIconDefault as CloneIconDefaultDuotone, CloneIconLight as CloneIconLightDuotone, CloneIconRegular as CloneIconRegularDuotone, CloneIconThin as CloneIconThinDuotone } from "../static/duotone/c.js";
import { CloneIconSolid as CloneIconSolidEtch } from "../static/etch/c.js";
import { CloneIconThin as CloneIconThinGraphite } from "../static/graphite/c.js";
import { CloneIconDuoRegular as CloneIconDuoRegularJelly, CloneIconFillRegular as CloneIconFillRegularJelly, CloneIconRegular as CloneIconRegularJelly } from "../static/jelly/c.js";
import { CloneIconSolid as CloneIconSolidMosaic } from "../static/mosaic/c.js";
import { CloneIconDuoSolid as CloneIconDuoSolidNotdog, CloneIconSolid as CloneIconSolidNotdog } from "../static/notdog/c.js";
import { CloneIconRegular as CloneIconRegularPixel } from "../static/pixel/c.js";
import { CloneIconLight as CloneIconLightSharp, CloneIconRegular as CloneIconRegularSharp, CloneIconSolid as CloneIconSolidSharp, CloneIconThin as CloneIconThinSharp } from "../static/sharp/c.js";
import { CloneIconLight as CloneIconLightSharpDuotone, CloneIconRegular as CloneIconRegularSharpDuotone, CloneIconSolid as CloneIconSolidSharpDuotone, CloneIconThin as CloneIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CloneIconLight as CloneIconLightThumbprint } from "../static/thumbprint/c.js";
import { CloneIconSolid as CloneIconSolidVellum } from "../static/vellum/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CloneIconRegularChisel,
  },
  "classic": {
    "light": CloneIconLightClassic,
    "regular": CloneIconRegularClassic,
    "solid": CloneIconSolidClassic,
    "thin": CloneIconThinClassic,
  },
  "duotone": {
    "default": CloneIconDefaultDuotone,
    "light": CloneIconLightDuotone,
    "regular": CloneIconRegularDuotone,
    "thin": CloneIconThinDuotone,
  },
  "etch": {
    "solid": CloneIconSolidEtch,
  },
  "graphite": {
    "thin": CloneIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CloneIconDuoRegularJelly,
    "fill-regular": CloneIconFillRegularJelly,
    "regular": CloneIconRegularJelly,
  },
  "mosaic": {
    "solid": CloneIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CloneIconDuoSolidNotdog,
    "solid": CloneIconSolidNotdog,
  },
  "pixel": {
    "regular": CloneIconRegularPixel,
  },
  "sharp": {
    "light": CloneIconLightSharp,
    "regular": CloneIconRegularSharp,
    "solid": CloneIconSolidSharp,
    "thin": CloneIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloneIconLightSharpDuotone,
    "regular": CloneIconRegularSharpDuotone,
    "solid": CloneIconSolidSharpDuotone,
    "thin": CloneIconThinSharpDuotone,
  },
  "thumbprint": {
    "light": CloneIconLightThumbprint,
  },
  "vellum": {
    "solid": CloneIconSolidVellum,
  },
};

export const CloneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
