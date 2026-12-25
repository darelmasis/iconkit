import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AdjustIconLight as AdjustIconLightClassic, AdjustIconRegular as AdjustIconRegularClassic, AdjustIconSolid as AdjustIconSolidClassic, AdjustIconThin as AdjustIconThinClassic } from "../static/classic/a.js";
import { AdjustIconDefault as AdjustIconDefaultDuotone, AdjustIconLight as AdjustIconLightDuotone, AdjustIconRegular as AdjustIconRegularDuotone, AdjustIconThin as AdjustIconThinDuotone } from "../static/duotone/a.js";
import { AdjustIconSolid as AdjustIconSolidEtch } from "../static/etch/a.js";
import { AdjustIconDuoRegular as AdjustIconDuoRegularJelly, AdjustIconFillRegular as AdjustIconFillRegularJelly, AdjustIconRegular as AdjustIconRegularJelly } from "../static/jelly/a.js";
import { AdjustIconSolid as AdjustIconSolidMosaic } from "../static/mosaic/a.js";
import { AdjustIconDuoSolid as AdjustIconDuoSolidNotdog, AdjustIconSolid as AdjustIconSolidNotdog } from "../static/notdog/a.js";
import { AdjustIconLight as AdjustIconLightSharp, AdjustIconRegular as AdjustIconRegularSharp, AdjustIconSolid as AdjustIconSolidSharp, AdjustIconThin as AdjustIconThinSharp } from "../static/sharp/a.js";
import { AdjustIconLight as AdjustIconLightSharpDuotone, AdjustIconRegular as AdjustIconRegularSharpDuotone, AdjustIconSolid as AdjustIconSolidSharpDuotone, AdjustIconThin as AdjustIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AdjustIconDuoRegular as AdjustIconDuoRegularSlab, AdjustIconPressDuoRegular as AdjustIconPressDuoRegularSlab, AdjustIconPressRegular as AdjustIconPressRegularSlab, AdjustIconRegular as AdjustIconRegularSlab } from "../static/slab/a.js";
import { AdjustIconLight as AdjustIconLightThumbprint } from "../static/thumbprint/a.js";
import { AdjustIconDuoSemibold as AdjustIconDuoSemiboldUtility, AdjustIconFillSemibold as AdjustIconFillSemiboldUtility, AdjustIconSemibold as AdjustIconSemiboldUtility } from "../static/utility/a.js";
import { AdjustIconSolid as AdjustIconSolidVellum } from "../static/vellum/a.js";
import { AdjustIconSemibold as AdjustIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AdjustIconLightClassic,
    "regular": AdjustIconRegularClassic,
    "solid": AdjustIconSolidClassic,
    "thin": AdjustIconThinClassic,
  },
  "duotone": {
    "default": AdjustIconDefaultDuotone,
    "light": AdjustIconLightDuotone,
    "regular": AdjustIconRegularDuotone,
    "thin": AdjustIconThinDuotone,
  },
  "etch": {
    "solid": AdjustIconSolidEtch,
  },
  "jelly": {
    "duo-regular": AdjustIconDuoRegularJelly,
    "fill-regular": AdjustIconFillRegularJelly,
    "regular": AdjustIconRegularJelly,
  },
  "mosaic": {
    "solid": AdjustIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": AdjustIconDuoSolidNotdog,
    "solid": AdjustIconSolidNotdog,
  },
  "sharp": {
    "light": AdjustIconLightSharp,
    "regular": AdjustIconRegularSharp,
    "solid": AdjustIconSolidSharp,
    "thin": AdjustIconThinSharp,
  },
  "sharp-duotone": {
    "light": AdjustIconLightSharpDuotone,
    "regular": AdjustIconRegularSharpDuotone,
    "solid": AdjustIconSolidSharpDuotone,
    "thin": AdjustIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": AdjustIconDuoRegularSlab,
    "press-duo-regular": AdjustIconPressDuoRegularSlab,
    "press-regular": AdjustIconPressRegularSlab,
    "regular": AdjustIconRegularSlab,
  },
  "thumbprint": {
    "light": AdjustIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": AdjustIconDuoSemiboldUtility,
    "fill-semibold": AdjustIconFillSemiboldUtility,
    "semibold": AdjustIconSemiboldUtility,
  },
  "vellum": {
    "solid": AdjustIconSolidVellum,
  },
  "whiteboard": {
    "semibold": AdjustIconSemiboldWhiteboard,
  },
};

export const AdjustIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
