import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlarmClockIconRegular as AlarmClockIconRegularChisel } from "../static/chisel/a.js";
import { AlarmClockIconLight as AlarmClockIconLightClassic, AlarmClockIconRegular as AlarmClockIconRegularClassic, AlarmClockIconSolid as AlarmClockIconSolidClassic, AlarmClockIconThin as AlarmClockIconThinClassic } from "../static/classic/a.js";
import { AlarmClockIconDefault as AlarmClockIconDefaultDuotone, AlarmClockIconLight as AlarmClockIconLightDuotone, AlarmClockIconRegular as AlarmClockIconRegularDuotone, AlarmClockIconThin as AlarmClockIconThinDuotone } from "../static/duotone/a.js";
import { AlarmClockIconSolid as AlarmClockIconSolidEtch } from "../static/etch/a.js";
import { AlarmClockIconThin as AlarmClockIconThinGraphite } from "../static/graphite/a.js";
import { AlarmClockIconDuoRegular as AlarmClockIconDuoRegularJelly, AlarmClockIconFillRegular as AlarmClockIconFillRegularJelly, AlarmClockIconRegular as AlarmClockIconRegularJelly } from "../static/jelly/a.js";
import { AlarmClockIconSolid as AlarmClockIconSolidMosaic } from "../static/mosaic/a.js";
import { AlarmClockIconDuoSolid as AlarmClockIconDuoSolidNotdog, AlarmClockIconSolid as AlarmClockIconSolidNotdog } from "../static/notdog/a.js";
import { AlarmClockIconRegular as AlarmClockIconRegularPixel } from "../static/pixel/a.js";
import { AlarmClockIconLight as AlarmClockIconLightSharp, AlarmClockIconRegular as AlarmClockIconRegularSharp, AlarmClockIconSolid as AlarmClockIconSolidSharp, AlarmClockIconThin as AlarmClockIconThinSharp } from "../static/sharp/a.js";
import { AlarmClockIconLight as AlarmClockIconLightSharpDuotone, AlarmClockIconRegular as AlarmClockIconRegularSharpDuotone, AlarmClockIconSolid as AlarmClockIconSolidSharpDuotone, AlarmClockIconThin as AlarmClockIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AlarmClockIconDuoRegular as AlarmClockIconDuoRegularSlab, AlarmClockIconPressDuoRegular as AlarmClockIconPressDuoRegularSlab, AlarmClockIconPressRegular as AlarmClockIconPressRegularSlab, AlarmClockIconRegular as AlarmClockIconRegularSlab } from "../static/slab/a.js";
import { AlarmClockIconLight as AlarmClockIconLightThumbprint } from "../static/thumbprint/a.js";
import { AlarmClockIconDuoSemibold as AlarmClockIconDuoSemiboldUtility, AlarmClockIconFillSemibold as AlarmClockIconFillSemiboldUtility, AlarmClockIconSemibold as AlarmClockIconSemiboldUtility } from "../static/utility/a.js";
import { AlarmClockIconSolid as AlarmClockIconSolidVellum } from "../static/vellum/a.js";
import { AlarmClockIconSemibold as AlarmClockIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": AlarmClockIconRegularChisel,
  },
  "classic": {
    "light": AlarmClockIconLightClassic,
    "regular": AlarmClockIconRegularClassic,
    "solid": AlarmClockIconSolidClassic,
    "thin": AlarmClockIconThinClassic,
  },
  "duotone": {
    "default": AlarmClockIconDefaultDuotone,
    "light": AlarmClockIconLightDuotone,
    "regular": AlarmClockIconRegularDuotone,
    "thin": AlarmClockIconThinDuotone,
  },
  "etch": {
    "solid": AlarmClockIconSolidEtch,
  },
  "graphite": {
    "thin": AlarmClockIconThinGraphite,
  },
  "jelly": {
    "duo-regular": AlarmClockIconDuoRegularJelly,
    "fill-regular": AlarmClockIconFillRegularJelly,
    "regular": AlarmClockIconRegularJelly,
  },
  "mosaic": {
    "solid": AlarmClockIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": AlarmClockIconDuoSolidNotdog,
    "solid": AlarmClockIconSolidNotdog,
  },
  "pixel": {
    "regular": AlarmClockIconRegularPixel,
  },
  "sharp": {
    "light": AlarmClockIconLightSharp,
    "regular": AlarmClockIconRegularSharp,
    "solid": AlarmClockIconSolidSharp,
    "thin": AlarmClockIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlarmClockIconLightSharpDuotone,
    "regular": AlarmClockIconRegularSharpDuotone,
    "solid": AlarmClockIconSolidSharpDuotone,
    "thin": AlarmClockIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": AlarmClockIconDuoRegularSlab,
    "press-duo-regular": AlarmClockIconPressDuoRegularSlab,
    "press-regular": AlarmClockIconPressRegularSlab,
    "regular": AlarmClockIconRegularSlab,
  },
  "thumbprint": {
    "light": AlarmClockIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": AlarmClockIconDuoSemiboldUtility,
    "fill-semibold": AlarmClockIconFillSemiboldUtility,
    "semibold": AlarmClockIconSemiboldUtility,
  },
  "vellum": {
    "solid": AlarmClockIconSolidVellum,
  },
  "whiteboard": {
    "semibold": AlarmClockIconSemiboldWhiteboard,
  },
};

export const AlarmClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
