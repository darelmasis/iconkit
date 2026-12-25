import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UmbrellaIconRegular as UmbrellaIconRegularChisel } from "../static/chisel/u.js";
import { UmbrellaIconLight as UmbrellaIconLightClassic, UmbrellaIconRegular as UmbrellaIconRegularClassic, UmbrellaIconSolid as UmbrellaIconSolidClassic, UmbrellaIconThin as UmbrellaIconThinClassic } from "../static/classic/u.js";
import { UmbrellaIconDefault as UmbrellaIconDefaultDuotone, UmbrellaIconLight as UmbrellaIconLightDuotone, UmbrellaIconRegular as UmbrellaIconRegularDuotone, UmbrellaIconThin as UmbrellaIconThinDuotone } from "../static/duotone/u.js";
import { UmbrellaIconSolid as UmbrellaIconSolidEtch } from "../static/etch/u.js";
import { UmbrellaIconThin as UmbrellaIconThinGraphite } from "../static/graphite/u.js";
import { UmbrellaIconDuoRegular as UmbrellaIconDuoRegularJelly, UmbrellaIconFillRegular as UmbrellaIconFillRegularJelly, UmbrellaIconRegular as UmbrellaIconRegularJelly } from "../static/jelly/u.js";
import { UmbrellaIconSolid as UmbrellaIconSolidMosaic } from "../static/mosaic/u.js";
import { UmbrellaIconDuoSolid as UmbrellaIconDuoSolidNotdog, UmbrellaIconSolid as UmbrellaIconSolidNotdog } from "../static/notdog/u.js";
import { UmbrellaIconRegular as UmbrellaIconRegularPixel } from "../static/pixel/u.js";
import { UmbrellaIconLight as UmbrellaIconLightSharp, UmbrellaIconRegular as UmbrellaIconRegularSharp, UmbrellaIconSolid as UmbrellaIconSolidSharp, UmbrellaIconThin as UmbrellaIconThinSharp } from "../static/sharp/u.js";
import { UmbrellaIconLight as UmbrellaIconLightSharpDuotone, UmbrellaIconRegular as UmbrellaIconRegularSharpDuotone, UmbrellaIconSolid as UmbrellaIconSolidSharpDuotone, UmbrellaIconThin as UmbrellaIconThinSharpDuotone } from "../static/sharp-duotone/u.js";
import { UmbrellaIconDuoRegular as UmbrellaIconDuoRegularSlab, UmbrellaIconPressDuoRegular as UmbrellaIconPressDuoRegularSlab, UmbrellaIconPressRegular as UmbrellaIconPressRegularSlab, UmbrellaIconRegular as UmbrellaIconRegularSlab } from "../static/slab/u.js";
import { UmbrellaIconLight as UmbrellaIconLightThumbprint } from "../static/thumbprint/u.js";
import { UmbrellaIconDuoSemibold as UmbrellaIconDuoSemiboldUtility, UmbrellaIconFillSemibold as UmbrellaIconFillSemiboldUtility, UmbrellaIconSemibold as UmbrellaIconSemiboldUtility } from "../static/utility/u.js";
import { UmbrellaIconSolid as UmbrellaIconSolidVellum } from "../static/vellum/u.js";
import { UmbrellaIconSemibold as UmbrellaIconSemiboldWhiteboard } from "../static/whiteboard/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": UmbrellaIconRegularChisel,
  },
  "classic": {
    "light": UmbrellaIconLightClassic,
    "regular": UmbrellaIconRegularClassic,
    "solid": UmbrellaIconSolidClassic,
    "thin": UmbrellaIconThinClassic,
  },
  "duotone": {
    "default": UmbrellaIconDefaultDuotone,
    "light": UmbrellaIconLightDuotone,
    "regular": UmbrellaIconRegularDuotone,
    "thin": UmbrellaIconThinDuotone,
  },
  "etch": {
    "solid": UmbrellaIconSolidEtch,
  },
  "graphite": {
    "thin": UmbrellaIconThinGraphite,
  },
  "jelly": {
    "duo-regular": UmbrellaIconDuoRegularJelly,
    "fill-regular": UmbrellaIconFillRegularJelly,
    "regular": UmbrellaIconRegularJelly,
  },
  "mosaic": {
    "solid": UmbrellaIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": UmbrellaIconDuoSolidNotdog,
    "solid": UmbrellaIconSolidNotdog,
  },
  "pixel": {
    "regular": UmbrellaIconRegularPixel,
  },
  "sharp": {
    "light": UmbrellaIconLightSharp,
    "regular": UmbrellaIconRegularSharp,
    "solid": UmbrellaIconSolidSharp,
    "thin": UmbrellaIconThinSharp,
  },
  "sharp-duotone": {
    "light": UmbrellaIconLightSharpDuotone,
    "regular": UmbrellaIconRegularSharpDuotone,
    "solid": UmbrellaIconSolidSharpDuotone,
    "thin": UmbrellaIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": UmbrellaIconDuoRegularSlab,
    "press-duo-regular": UmbrellaIconPressDuoRegularSlab,
    "press-regular": UmbrellaIconPressRegularSlab,
    "regular": UmbrellaIconRegularSlab,
  },
  "thumbprint": {
    "light": UmbrellaIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": UmbrellaIconDuoSemiboldUtility,
    "fill-semibold": UmbrellaIconFillSemiboldUtility,
    "semibold": UmbrellaIconSemiboldUtility,
  },
  "vellum": {
    "solid": UmbrellaIconSolidVellum,
  },
  "whiteboard": {
    "semibold": UmbrellaIconSemiboldWhiteboard,
  },
};

export const UmbrellaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
