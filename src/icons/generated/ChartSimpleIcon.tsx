import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartSimpleIconLight as ChartSimpleIconLightClassic, ChartSimpleIconRegular as ChartSimpleIconRegularClassic, ChartSimpleIconSolid as ChartSimpleIconSolidClassic, ChartSimpleIconThin as ChartSimpleIconThinClassic } from "../static/classic/c.js";
import { ChartSimpleIconDefault as ChartSimpleIconDefaultDuotone, ChartSimpleIconLight as ChartSimpleIconLightDuotone, ChartSimpleIconRegular as ChartSimpleIconRegularDuotone, ChartSimpleIconThin as ChartSimpleIconThinDuotone } from "../static/duotone/c.js";
import { ChartSimpleIconSolid as ChartSimpleIconSolidEtch } from "../static/etch/c.js";
import { ChartSimpleIconThin as ChartSimpleIconThinGraphite } from "../static/graphite/c.js";
import { ChartSimpleIconSolid as ChartSimpleIconSolidMosaic } from "../static/mosaic/c.js";
import { ChartSimpleIconLight as ChartSimpleIconLightSharp, ChartSimpleIconRegular as ChartSimpleIconRegularSharp, ChartSimpleIconSolid as ChartSimpleIconSolidSharp, ChartSimpleIconThin as ChartSimpleIconThinSharp } from "../static/sharp/c.js";
import { ChartSimpleIconLight as ChartSimpleIconLightSharpDuotone, ChartSimpleIconRegular as ChartSimpleIconRegularSharpDuotone, ChartSimpleIconSolid as ChartSimpleIconSolidSharpDuotone, ChartSimpleIconThin as ChartSimpleIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { ChartSimpleIconLight as ChartSimpleIconLightThumbprint } from "../static/thumbprint/c.js";
import { ChartSimpleIconDuoSemibold as ChartSimpleIconDuoSemiboldUtility, ChartSimpleIconFillSemibold as ChartSimpleIconFillSemiboldUtility, ChartSimpleIconSemibold as ChartSimpleIconSemiboldUtility } from "../static/utility/c.js";
import { ChartSimpleIconSolid as ChartSimpleIconSolidVellum } from "../static/vellum/c.js";
import { ChartSimpleIconSemibold as ChartSimpleIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartSimpleIconLightClassic,
    "regular": ChartSimpleIconRegularClassic,
    "solid": ChartSimpleIconSolidClassic,
    "thin": ChartSimpleIconThinClassic,
  },
  "duotone": {
    "default": ChartSimpleIconDefaultDuotone,
    "light": ChartSimpleIconLightDuotone,
    "regular": ChartSimpleIconRegularDuotone,
    "thin": ChartSimpleIconThinDuotone,
  },
  "etch": {
    "solid": ChartSimpleIconSolidEtch,
  },
  "graphite": {
    "thin": ChartSimpleIconThinGraphite,
  },
  "mosaic": {
    "solid": ChartSimpleIconSolidMosaic,
  },
  "sharp": {
    "light": ChartSimpleIconLightSharp,
    "regular": ChartSimpleIconRegularSharp,
    "solid": ChartSimpleIconSolidSharp,
    "thin": ChartSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartSimpleIconLightSharpDuotone,
    "regular": ChartSimpleIconRegularSharpDuotone,
    "solid": ChartSimpleIconSolidSharpDuotone,
    "thin": ChartSimpleIconThinSharpDuotone,
  },
  "thumbprint": {
    "light": ChartSimpleIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ChartSimpleIconDuoSemiboldUtility,
    "fill-semibold": ChartSimpleIconFillSemiboldUtility,
    "semibold": ChartSimpleIconSemiboldUtility,
  },
  "vellum": {
    "solid": ChartSimpleIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ChartSimpleIconSemiboldWhiteboard,
  },
};

export const ChartSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
