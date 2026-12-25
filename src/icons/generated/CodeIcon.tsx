import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CodeIconRegular as CodeIconRegularChisel } from "../static/chisel/c.js";
import { CodeIconLight as CodeIconLightClassic, CodeIconRegular as CodeIconRegularClassic, CodeIconSolid as CodeIconSolidClassic, CodeIconThin as CodeIconThinClassic } from "../static/classic/c.js";
import { CodeIconDefault as CodeIconDefaultDuotone, CodeIconLight as CodeIconLightDuotone, CodeIconRegular as CodeIconRegularDuotone, CodeIconThin as CodeIconThinDuotone } from "../static/duotone/c.js";
import { CodeIconSolid as CodeIconSolidEtch } from "../static/etch/c.js";
import { CodeIconThin as CodeIconThinGraphite } from "../static/graphite/c.js";
import { CodeIconDuoRegular as CodeIconDuoRegularJelly, CodeIconFillRegular as CodeIconFillRegularJelly, CodeIconRegular as CodeIconRegularJelly } from "../static/jelly/c.js";
import { CodeIconSolid as CodeIconSolidMosaic } from "../static/mosaic/c.js";
import { CodeIconDuoSolid as CodeIconDuoSolidNotdog, CodeIconSolid as CodeIconSolidNotdog } from "../static/notdog/c.js";
import { CodeIconRegular as CodeIconRegularPixel } from "../static/pixel/c.js";
import { CodeIconLight as CodeIconLightSharp, CodeIconRegular as CodeIconRegularSharp, CodeIconSolid as CodeIconSolidSharp, CodeIconThin as CodeIconThinSharp } from "../static/sharp/c.js";
import { CodeIconLight as CodeIconLightSharpDuotone, CodeIconRegular as CodeIconRegularSharpDuotone, CodeIconSolid as CodeIconSolidSharpDuotone, CodeIconThin as CodeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CodeIconDuoRegular as CodeIconDuoRegularSlab, CodeIconPressDuoRegular as CodeIconPressDuoRegularSlab, CodeIconPressRegular as CodeIconPressRegularSlab, CodeIconRegular as CodeIconRegularSlab } from "../static/slab/c.js";
import { CodeIconLight as CodeIconLightThumbprint } from "../static/thumbprint/c.js";
import { CodeIconDuoSemibold as CodeIconDuoSemiboldUtility, CodeIconFillSemibold as CodeIconFillSemiboldUtility, CodeIconSemibold as CodeIconSemiboldUtility } from "../static/utility/c.js";
import { CodeIconSolid as CodeIconSolidVellum } from "../static/vellum/c.js";
import { CodeIconSemibold as CodeIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CodeIconRegularChisel,
  },
  "classic": {
    "light": CodeIconLightClassic,
    "regular": CodeIconRegularClassic,
    "solid": CodeIconSolidClassic,
    "thin": CodeIconThinClassic,
  },
  "duotone": {
    "default": CodeIconDefaultDuotone,
    "light": CodeIconLightDuotone,
    "regular": CodeIconRegularDuotone,
    "thin": CodeIconThinDuotone,
  },
  "etch": {
    "solid": CodeIconSolidEtch,
  },
  "graphite": {
    "thin": CodeIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CodeIconDuoRegularJelly,
    "fill-regular": CodeIconFillRegularJelly,
    "regular": CodeIconRegularJelly,
  },
  "mosaic": {
    "solid": CodeIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CodeIconDuoSolidNotdog,
    "solid": CodeIconSolidNotdog,
  },
  "pixel": {
    "regular": CodeIconRegularPixel,
  },
  "sharp": {
    "light": CodeIconLightSharp,
    "regular": CodeIconRegularSharp,
    "solid": CodeIconSolidSharp,
    "thin": CodeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CodeIconLightSharpDuotone,
    "regular": CodeIconRegularSharpDuotone,
    "solid": CodeIconSolidSharpDuotone,
    "thin": CodeIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CodeIconDuoRegularSlab,
    "press-duo-regular": CodeIconPressDuoRegularSlab,
    "press-regular": CodeIconPressRegularSlab,
    "regular": CodeIconRegularSlab,
  },
  "thumbprint": {
    "light": CodeIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CodeIconDuoSemiboldUtility,
    "fill-semibold": CodeIconFillSemiboldUtility,
    "semibold": CodeIconSemiboldUtility,
  },
  "vellum": {
    "solid": CodeIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CodeIconSemiboldWhiteboard,
  },
};

export const CodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
