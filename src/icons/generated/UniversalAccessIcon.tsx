import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UniversalAccessIconRegular as UniversalAccessIconRegularChisel } from "../static/chisel/u.js";
import { UniversalAccessIconLight as UniversalAccessIconLightClassic, UniversalAccessIconRegular as UniversalAccessIconRegularClassic, UniversalAccessIconSolid as UniversalAccessIconSolidClassic, UniversalAccessIconThin as UniversalAccessIconThinClassic } from "../static/classic/u.js";
import { UniversalAccessIconDefault as UniversalAccessIconDefaultDuotone, UniversalAccessIconLight as UniversalAccessIconLightDuotone, UniversalAccessIconRegular as UniversalAccessIconRegularDuotone, UniversalAccessIconThin as UniversalAccessIconThinDuotone } from "../static/duotone/u.js";
import { UniversalAccessIconSolid as UniversalAccessIconSolidEtch } from "../static/etch/u.js";
import { UniversalAccessIconThin as UniversalAccessIconThinGraphite } from "../static/graphite/u.js";
import { UniversalAccessIconDuoRegular as UniversalAccessIconDuoRegularJelly, UniversalAccessIconFillRegular as UniversalAccessIconFillRegularJelly, UniversalAccessIconRegular as UniversalAccessIconRegularJelly } from "../static/jelly/u.js";
import { UniversalAccessIconSolid as UniversalAccessIconSolidMosaic } from "../static/mosaic/u.js";
import { UniversalAccessIconDuoSolid as UniversalAccessIconDuoSolidNotdog, UniversalAccessIconSolid as UniversalAccessIconSolidNotdog } from "../static/notdog/u.js";
import { UniversalAccessIconRegular as UniversalAccessIconRegularPixel } from "../static/pixel/u.js";
import { UniversalAccessIconLight as UniversalAccessIconLightSharp, UniversalAccessIconRegular as UniversalAccessIconRegularSharp, UniversalAccessIconSolid as UniversalAccessIconSolidSharp, UniversalAccessIconThin as UniversalAccessIconThinSharp } from "../static/sharp/u.js";
import { UniversalAccessIconLight as UniversalAccessIconLightSharpDuotone, UniversalAccessIconRegular as UniversalAccessIconRegularSharpDuotone, UniversalAccessIconSolid as UniversalAccessIconSolidSharpDuotone, UniversalAccessIconThin as UniversalAccessIconThinSharpDuotone } from "../static/sharp-duotone/u.js";
import { UniversalAccessIconDuoRegular as UniversalAccessIconDuoRegularSlab, UniversalAccessIconPressDuoRegular as UniversalAccessIconPressDuoRegularSlab, UniversalAccessIconPressRegular as UniversalAccessIconPressRegularSlab, UniversalAccessIconRegular as UniversalAccessIconRegularSlab } from "../static/slab/u.js";
import { UniversalAccessIconLight as UniversalAccessIconLightThumbprint } from "../static/thumbprint/u.js";
import { UniversalAccessIconDuoSemibold as UniversalAccessIconDuoSemiboldUtility, UniversalAccessIconFillSemibold as UniversalAccessIconFillSemiboldUtility, UniversalAccessIconSemibold as UniversalAccessIconSemiboldUtility } from "../static/utility/u.js";
import { UniversalAccessIconSolid as UniversalAccessIconSolidVellum } from "../static/vellum/u.js";
import { UniversalAccessIconSemibold as UniversalAccessIconSemiboldWhiteboard } from "../static/whiteboard/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": UniversalAccessIconRegularChisel,
  },
  "classic": {
    "light": UniversalAccessIconLightClassic,
    "regular": UniversalAccessIconRegularClassic,
    "solid": UniversalAccessIconSolidClassic,
    "thin": UniversalAccessIconThinClassic,
  },
  "duotone": {
    "default": UniversalAccessIconDefaultDuotone,
    "light": UniversalAccessIconLightDuotone,
    "regular": UniversalAccessIconRegularDuotone,
    "thin": UniversalAccessIconThinDuotone,
  },
  "etch": {
    "solid": UniversalAccessIconSolidEtch,
  },
  "graphite": {
    "thin": UniversalAccessIconThinGraphite,
  },
  "jelly": {
    "duo-regular": UniversalAccessIconDuoRegularJelly,
    "fill-regular": UniversalAccessIconFillRegularJelly,
    "regular": UniversalAccessIconRegularJelly,
  },
  "mosaic": {
    "solid": UniversalAccessIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": UniversalAccessIconDuoSolidNotdog,
    "solid": UniversalAccessIconSolidNotdog,
  },
  "pixel": {
    "regular": UniversalAccessIconRegularPixel,
  },
  "sharp": {
    "light": UniversalAccessIconLightSharp,
    "regular": UniversalAccessIconRegularSharp,
    "solid": UniversalAccessIconSolidSharp,
    "thin": UniversalAccessIconThinSharp,
  },
  "sharp-duotone": {
    "light": UniversalAccessIconLightSharpDuotone,
    "regular": UniversalAccessIconRegularSharpDuotone,
    "solid": UniversalAccessIconSolidSharpDuotone,
    "thin": UniversalAccessIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": UniversalAccessIconDuoRegularSlab,
    "press-duo-regular": UniversalAccessIconPressDuoRegularSlab,
    "press-regular": UniversalAccessIconPressRegularSlab,
    "regular": UniversalAccessIconRegularSlab,
  },
  "thumbprint": {
    "light": UniversalAccessIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": UniversalAccessIconDuoSemiboldUtility,
    "fill-semibold": UniversalAccessIconFillSemiboldUtility,
    "semibold": UniversalAccessIconSemiboldUtility,
  },
  "vellum": {
    "solid": UniversalAccessIconSolidVellum,
  },
  "whiteboard": {
    "semibold": UniversalAccessIconSemiboldWhiteboard,
  },
};

export const UniversalAccessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
