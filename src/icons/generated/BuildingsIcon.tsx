import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuildingsIconRegular as BuildingsIconRegularChisel } from "../static/chisel/b.js";
import { BuildingsIconLight as BuildingsIconLightClassic, BuildingsIconRegular as BuildingsIconRegularClassic, BuildingsIconSolid as BuildingsIconSolidClassic, BuildingsIconThin as BuildingsIconThinClassic } from "../static/classic/b.js";
import { BuildingsIconDefault as BuildingsIconDefaultDuotone, BuildingsIconLight as BuildingsIconLightDuotone, BuildingsIconRegular as BuildingsIconRegularDuotone, BuildingsIconThin as BuildingsIconThinDuotone } from "../static/duotone/b.js";
import { BuildingsIconSolid as BuildingsIconSolidEtch } from "../static/etch/b.js";
import { BuildingsIconThin as BuildingsIconThinGraphite } from "../static/graphite/b.js";
import { BuildingsIconSolid as BuildingsIconSolidMosaic } from "../static/mosaic/b.js";
import { BuildingsIconRegular as BuildingsIconRegularPixel } from "../static/pixel/b.js";
import { BuildingsIconLight as BuildingsIconLightSharp, BuildingsIconRegular as BuildingsIconRegularSharp, BuildingsIconSolid as BuildingsIconSolidSharp, BuildingsIconThin as BuildingsIconThinSharp } from "../static/sharp/b.js";
import { BuildingsIconLight as BuildingsIconLightSharpDuotone, BuildingsIconRegular as BuildingsIconRegularSharpDuotone, BuildingsIconSolid as BuildingsIconSolidSharpDuotone, BuildingsIconThin as BuildingsIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BuildingsIconLight as BuildingsIconLightThumbprint } from "../static/thumbprint/b.js";
import { BuildingsIconDuoSemibold as BuildingsIconDuoSemiboldUtility, BuildingsIconFillSemibold as BuildingsIconFillSemiboldUtility, BuildingsIconSemibold as BuildingsIconSemiboldUtility } from "../static/utility/b.js";
import { BuildingsIconSolid as BuildingsIconSolidVellum } from "../static/vellum/b.js";
import { BuildingsIconSemibold as BuildingsIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BuildingsIconRegularChisel,
  },
  "classic": {
    "light": BuildingsIconLightClassic,
    "regular": BuildingsIconRegularClassic,
    "solid": BuildingsIconSolidClassic,
    "thin": BuildingsIconThinClassic,
  },
  "duotone": {
    "default": BuildingsIconDefaultDuotone,
    "light": BuildingsIconLightDuotone,
    "regular": BuildingsIconRegularDuotone,
    "thin": BuildingsIconThinDuotone,
  },
  "etch": {
    "solid": BuildingsIconSolidEtch,
  },
  "graphite": {
    "thin": BuildingsIconThinGraphite,
  },
  "mosaic": {
    "solid": BuildingsIconSolidMosaic,
  },
  "pixel": {
    "regular": BuildingsIconRegularPixel,
  },
  "sharp": {
    "light": BuildingsIconLightSharp,
    "regular": BuildingsIconRegularSharp,
    "solid": BuildingsIconSolidSharp,
    "thin": BuildingsIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuildingsIconLightSharpDuotone,
    "regular": BuildingsIconRegularSharpDuotone,
    "solid": BuildingsIconSolidSharpDuotone,
    "thin": BuildingsIconThinSharpDuotone,
  },
  "thumbprint": {
    "light": BuildingsIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BuildingsIconDuoSemiboldUtility,
    "fill-semibold": BuildingsIconFillSemiboldUtility,
    "semibold": BuildingsIconSemiboldUtility,
  },
  "vellum": {
    "solid": BuildingsIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BuildingsIconSemiboldWhiteboard,
  },
};

export const BuildingsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
