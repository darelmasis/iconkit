import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarIconRegular as CalendarIconRegularChisel } from "../static/chisel/c.js";
import { CalendarIconLight as CalendarIconLightClassic, CalendarIconRegular as CalendarIconRegularClassic, CalendarIconSolid as CalendarIconSolidClassic, CalendarIconThin as CalendarIconThinClassic } from "../static/classic/c.js";
import { CalendarIconDefault as CalendarIconDefaultDuotone, CalendarIconLight as CalendarIconLightDuotone, CalendarIconRegular as CalendarIconRegularDuotone, CalendarIconThin as CalendarIconThinDuotone } from "../static/duotone/c.js";
import { CalendarIconSolid as CalendarIconSolidEtch } from "../static/etch/c.js";
import { CalendarIconThin as CalendarIconThinGraphite } from "../static/graphite/c.js";
import { CalendarIconDuoRegular as CalendarIconDuoRegularJelly, CalendarIconFillRegular as CalendarIconFillRegularJelly, CalendarIconRegular as CalendarIconRegularJelly } from "../static/jelly/c.js";
import { CalendarIconSolid as CalendarIconSolidMosaic } from "../static/mosaic/c.js";
import { CalendarIconDuoSolid as CalendarIconDuoSolidNotdog, CalendarIconSolid as CalendarIconSolidNotdog } from "../static/notdog/c.js";
import { CalendarIconRegular as CalendarIconRegularPixel } from "../static/pixel/c.js";
import { CalendarIconLight as CalendarIconLightSharp, CalendarIconRegular as CalendarIconRegularSharp, CalendarIconSolid as CalendarIconSolidSharp, CalendarIconThin as CalendarIconThinSharp } from "../static/sharp/c.js";
import { CalendarIconLight as CalendarIconLightSharpDuotone, CalendarIconRegular as CalendarIconRegularSharpDuotone, CalendarIconSolid as CalendarIconSolidSharpDuotone, CalendarIconThin as CalendarIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CalendarIconDuoRegular as CalendarIconDuoRegularSlab, CalendarIconPressDuoRegular as CalendarIconPressDuoRegularSlab, CalendarIconPressRegular as CalendarIconPressRegularSlab, CalendarIconRegular as CalendarIconRegularSlab } from "../static/slab/c.js";
import { CalendarIconLight as CalendarIconLightThumbprint } from "../static/thumbprint/c.js";
import { CalendarIconDuoSemibold as CalendarIconDuoSemiboldUtility, CalendarIconFillSemibold as CalendarIconFillSemiboldUtility, CalendarIconSemibold as CalendarIconSemiboldUtility } from "../static/utility/c.js";
import { CalendarIconSolid as CalendarIconSolidVellum } from "../static/vellum/c.js";
import { CalendarIconSemibold as CalendarIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CalendarIconRegularChisel,
  },
  "classic": {
    "light": CalendarIconLightClassic,
    "regular": CalendarIconRegularClassic,
    "solid": CalendarIconSolidClassic,
    "thin": CalendarIconThinClassic,
  },
  "duotone": {
    "default": CalendarIconDefaultDuotone,
    "light": CalendarIconLightDuotone,
    "regular": CalendarIconRegularDuotone,
    "thin": CalendarIconThinDuotone,
  },
  "etch": {
    "solid": CalendarIconSolidEtch,
  },
  "graphite": {
    "thin": CalendarIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CalendarIconDuoRegularJelly,
    "fill-regular": CalendarIconFillRegularJelly,
    "regular": CalendarIconRegularJelly,
  },
  "mosaic": {
    "solid": CalendarIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CalendarIconDuoSolidNotdog,
    "solid": CalendarIconSolidNotdog,
  },
  "pixel": {
    "regular": CalendarIconRegularPixel,
  },
  "sharp": {
    "light": CalendarIconLightSharp,
    "regular": CalendarIconRegularSharp,
    "solid": CalendarIconSolidSharp,
    "thin": CalendarIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarIconLightSharpDuotone,
    "regular": CalendarIconRegularSharpDuotone,
    "solid": CalendarIconSolidSharpDuotone,
    "thin": CalendarIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CalendarIconDuoRegularSlab,
    "press-duo-regular": CalendarIconPressDuoRegularSlab,
    "press-regular": CalendarIconPressRegularSlab,
    "regular": CalendarIconRegularSlab,
  },
  "thumbprint": {
    "light": CalendarIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CalendarIconDuoSemiboldUtility,
    "fill-semibold": CalendarIconFillSemiboldUtility,
    "semibold": CalendarIconSemiboldUtility,
  },
  "vellum": {
    "solid": CalendarIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CalendarIconSemiboldWhiteboard,
  },
};

export const CalendarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
