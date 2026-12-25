import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TicketIconRegular as TicketIconRegularChisel } from "../static/chisel/t.js";
import { TicketIconLight as TicketIconLightClassic, TicketIconRegular as TicketIconRegularClassic, TicketIconSolid as TicketIconSolidClassic, TicketIconThin as TicketIconThinClassic } from "../static/classic/t.js";
import { TicketIconDefault as TicketIconDefaultDuotone, TicketIconLight as TicketIconLightDuotone, TicketIconRegular as TicketIconRegularDuotone, TicketIconThin as TicketIconThinDuotone } from "../static/duotone/t.js";
import { TicketIconSolid as TicketIconSolidEtch } from "../static/etch/t.js";
import { TicketIconThin as TicketIconThinGraphite } from "../static/graphite/t.js";
import { TicketIconDuoRegular as TicketIconDuoRegularJelly, TicketIconFillRegular as TicketIconFillRegularJelly, TicketIconRegular as TicketIconRegularJelly } from "../static/jelly/t.js";
import { TicketIconSolid as TicketIconSolidMosaic } from "../static/mosaic/t.js";
import { TicketIconDuoSolid as TicketIconDuoSolidNotdog, TicketIconSolid as TicketIconSolidNotdog } from "../static/notdog/t.js";
import { TicketIconRegular as TicketIconRegularPixel } from "../static/pixel/t.js";
import { TicketIconLight as TicketIconLightSharp, TicketIconRegular as TicketIconRegularSharp, TicketIconSolid as TicketIconSolidSharp, TicketIconThin as TicketIconThinSharp } from "../static/sharp/t.js";
import { TicketIconLight as TicketIconLightSharpDuotone, TicketIconRegular as TicketIconRegularSharpDuotone, TicketIconSolid as TicketIconSolidSharpDuotone, TicketIconThin as TicketIconThinSharpDuotone } from "../static/sharp-duotone/t.js";
import { TicketIconDuoRegular as TicketIconDuoRegularSlab, TicketIconPressDuoRegular as TicketIconPressDuoRegularSlab, TicketIconPressRegular as TicketIconPressRegularSlab, TicketIconRegular as TicketIconRegularSlab } from "../static/slab/t.js";
import { TicketIconLight as TicketIconLightThumbprint } from "../static/thumbprint/t.js";
import { TicketIconDuoSemibold as TicketIconDuoSemiboldUtility, TicketIconFillSemibold as TicketIconFillSemiboldUtility, TicketIconSemibold as TicketIconSemiboldUtility } from "../static/utility/t.js";
import { TicketIconSolid as TicketIconSolidVellum } from "../static/vellum/t.js";
import { TicketIconSemibold as TicketIconSemiboldWhiteboard } from "../static/whiteboard/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": TicketIconRegularChisel,
  },
  "classic": {
    "light": TicketIconLightClassic,
    "regular": TicketIconRegularClassic,
    "solid": TicketIconSolidClassic,
    "thin": TicketIconThinClassic,
  },
  "duotone": {
    "default": TicketIconDefaultDuotone,
    "light": TicketIconLightDuotone,
    "regular": TicketIconRegularDuotone,
    "thin": TicketIconThinDuotone,
  },
  "etch": {
    "solid": TicketIconSolidEtch,
  },
  "graphite": {
    "thin": TicketIconThinGraphite,
  },
  "jelly": {
    "duo-regular": TicketIconDuoRegularJelly,
    "fill-regular": TicketIconFillRegularJelly,
    "regular": TicketIconRegularJelly,
  },
  "mosaic": {
    "solid": TicketIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": TicketIconDuoSolidNotdog,
    "solid": TicketIconSolidNotdog,
  },
  "pixel": {
    "regular": TicketIconRegularPixel,
  },
  "sharp": {
    "light": TicketIconLightSharp,
    "regular": TicketIconRegularSharp,
    "solid": TicketIconSolidSharp,
    "thin": TicketIconThinSharp,
  },
  "sharp-duotone": {
    "light": TicketIconLightSharpDuotone,
    "regular": TicketIconRegularSharpDuotone,
    "solid": TicketIconSolidSharpDuotone,
    "thin": TicketIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": TicketIconDuoRegularSlab,
    "press-duo-regular": TicketIconPressDuoRegularSlab,
    "press-regular": TicketIconPressRegularSlab,
    "regular": TicketIconRegularSlab,
  },
  "thumbprint": {
    "light": TicketIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": TicketIconDuoSemiboldUtility,
    "fill-semibold": TicketIconFillSemiboldUtility,
    "semibold": TicketIconSemiboldUtility,
  },
  "vellum": {
    "solid": TicketIconSolidVellum,
  },
  "whiteboard": {
    "semibold": TicketIconSemiboldWhiteboard,
  },
};

export const TicketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
