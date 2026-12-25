import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PauseIconRegular as PauseIconRegularChisel } from "../static/chisel/p.js";
import { PauseIconLight as PauseIconLightClassic, PauseIconRegular as PauseIconRegularClassic, PauseIconSolid as PauseIconSolidClassic, PauseIconThin as PauseIconThinClassic } from "../static/classic/p.js";
import { PauseIconLight as PauseIconLightDuotone, PauseIconRegular as PauseIconRegularDuotone, PauseIconThin as PauseIconThinDuotone } from "../static/duotone/p.js";
import { PauseIconSolid as PauseIconSolidEtch } from "../static/etch/p.js";
import { PauseIconThin as PauseIconThinGraphite } from "../static/graphite/p.js";
import { PauseIconDuoRegular as PauseIconDuoRegularJelly, PauseIconFillRegular as PauseIconFillRegularJelly, PauseIconRegular as PauseIconRegularJelly } from "../static/jelly/p.js";
import { PauseIconSolid as PauseIconSolidMosaic } from "../static/mosaic/p.js";
import { PauseIconDuoSolid as PauseIconDuoSolidNotdog, PauseIconSolid as PauseIconSolidNotdog } from "../static/notdog/p.js";
import { PauseIconRegular as PauseIconRegularPixel } from "../static/pixel/p.js";
import { PauseIconLight as PauseIconLightSharp, PauseIconRegular as PauseIconRegularSharp, PauseIconSolid as PauseIconSolidSharp, PauseIconThin as PauseIconThinSharp } from "../static/sharp/p.js";
import { PauseIconLight as PauseIconLightSharpDuotone, PauseIconRegular as PauseIconRegularSharpDuotone, PauseIconThin as PauseIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PauseIconDuoRegular as PauseIconDuoRegularSlab, PauseIconPressDuoRegular as PauseIconPressDuoRegularSlab, PauseIconPressRegular as PauseIconPressRegularSlab, PauseIconRegular as PauseIconRegularSlab } from "../static/slab/p.js";
import { PauseIconLight as PauseIconLightThumbprint } from "../static/thumbprint/p.js";
import { PauseIconDuoSemibold as PauseIconDuoSemiboldUtility, PauseIconFillSemibold as PauseIconFillSemiboldUtility, PauseIconSemibold as PauseIconSemiboldUtility } from "../static/utility/p.js";
import { PauseIconSolid as PauseIconSolidVellum } from "../static/vellum/p.js";
import { PauseIconSemibold as PauseIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": PauseIconRegularChisel,
  },
  "classic": {
    "light": PauseIconLightClassic,
    "regular": PauseIconRegularClassic,
    "solid": PauseIconSolidClassic,
    "thin": PauseIconThinClassic,
  },
  "duotone": {
    "light": PauseIconLightDuotone,
    "regular": PauseIconRegularDuotone,
    "thin": PauseIconThinDuotone,
  },
  "etch": {
    "solid": PauseIconSolidEtch,
  },
  "graphite": {
    "thin": PauseIconThinGraphite,
  },
  "jelly": {
    "duo-regular": PauseIconDuoRegularJelly,
    "fill-regular": PauseIconFillRegularJelly,
    "regular": PauseIconRegularJelly,
  },
  "mosaic": {
    "solid": PauseIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": PauseIconDuoSolidNotdog,
    "solid": PauseIconSolidNotdog,
  },
  "pixel": {
    "regular": PauseIconRegularPixel,
  },
  "sharp": {
    "light": PauseIconLightSharp,
    "regular": PauseIconRegularSharp,
    "solid": PauseIconSolidSharp,
    "thin": PauseIconThinSharp,
  },
  "sharp-duotone": {
    "light": PauseIconLightSharpDuotone,
    "regular": PauseIconRegularSharpDuotone,
    "thin": PauseIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": PauseIconDuoRegularSlab,
    "press-duo-regular": PauseIconPressDuoRegularSlab,
    "press-regular": PauseIconPressRegularSlab,
    "regular": PauseIconRegularSlab,
  },
  "thumbprint": {
    "light": PauseIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": PauseIconDuoSemiboldUtility,
    "fill-semibold": PauseIconFillSemiboldUtility,
    "semibold": PauseIconSemiboldUtility,
  },
  "vellum": {
    "solid": PauseIconSolidVellum,
  },
  "whiteboard": {
    "semibold": PauseIconSemiboldWhiteboard,
  },
};

export const PauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
