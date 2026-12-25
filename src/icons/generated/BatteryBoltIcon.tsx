import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BatteryBoltIconRegular as BatteryBoltIconRegularChisel } from "../static/chisel/b.js";
import { BatteryBoltIconLight as BatteryBoltIconLightClassic, BatteryBoltIconRegular as BatteryBoltIconRegularClassic, BatteryBoltIconSolid as BatteryBoltIconSolidClassic, BatteryBoltIconThin as BatteryBoltIconThinClassic } from "../static/classic/b.js";
import { BatteryBoltIconDefault as BatteryBoltIconDefaultDuotone, BatteryBoltIconLight as BatteryBoltIconLightDuotone, BatteryBoltIconRegular as BatteryBoltIconRegularDuotone, BatteryBoltIconThin as BatteryBoltIconThinDuotone } from "../static/duotone/b.js";
import { BatteryBoltIconSolid as BatteryBoltIconSolidEtch } from "../static/etch/b.js";
import { BatteryBoltIconThin as BatteryBoltIconThinGraphite } from "../static/graphite/b.js";
import { BatteryBoltIconDuoRegular as BatteryBoltIconDuoRegularJelly, BatteryBoltIconFillRegular as BatteryBoltIconFillRegularJelly, BatteryBoltIconRegular as BatteryBoltIconRegularJelly } from "../static/jelly/b.js";
import { BatteryBoltIconSolid as BatteryBoltIconSolidMosaic } from "../static/mosaic/b.js";
import { BatteryBoltIconDuoSolid as BatteryBoltIconDuoSolidNotdog, BatteryBoltIconSolid as BatteryBoltIconSolidNotdog } from "../static/notdog/b.js";
import { BatteryBoltIconRegular as BatteryBoltIconRegularPixel } from "../static/pixel/b.js";
import { BatteryBoltIconLight as BatteryBoltIconLightSharp, BatteryBoltIconRegular as BatteryBoltIconRegularSharp, BatteryBoltIconSolid as BatteryBoltIconSolidSharp, BatteryBoltIconThin as BatteryBoltIconThinSharp } from "../static/sharp/b.js";
import { BatteryBoltIconLight as BatteryBoltIconLightSharpDuotone, BatteryBoltIconRegular as BatteryBoltIconRegularSharpDuotone, BatteryBoltIconSolid as BatteryBoltIconSolidSharpDuotone, BatteryBoltIconThin as BatteryBoltIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BatteryBoltIconDuoRegular as BatteryBoltIconDuoRegularSlab, BatteryBoltIconPressDuoRegular as BatteryBoltIconPressDuoRegularSlab, BatteryBoltIconPressRegular as BatteryBoltIconPressRegularSlab, BatteryBoltIconRegular as BatteryBoltIconRegularSlab } from "../static/slab/b.js";
import { BatteryBoltIconLight as BatteryBoltIconLightThumbprint } from "../static/thumbprint/b.js";
import { BatteryBoltIconDuoSemibold as BatteryBoltIconDuoSemiboldUtility, BatteryBoltIconFillSemibold as BatteryBoltIconFillSemiboldUtility, BatteryBoltIconSemibold as BatteryBoltIconSemiboldUtility } from "../static/utility/b.js";
import { BatteryBoltIconSolid as BatteryBoltIconSolidVellum } from "../static/vellum/b.js";
import { BatteryBoltIconSemibold as BatteryBoltIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BatteryBoltIconRegularChisel,
  },
  "classic": {
    "light": BatteryBoltIconLightClassic,
    "regular": BatteryBoltIconRegularClassic,
    "solid": BatteryBoltIconSolidClassic,
    "thin": BatteryBoltIconThinClassic,
  },
  "duotone": {
    "default": BatteryBoltIconDefaultDuotone,
    "light": BatteryBoltIconLightDuotone,
    "regular": BatteryBoltIconRegularDuotone,
    "thin": BatteryBoltIconThinDuotone,
  },
  "etch": {
    "solid": BatteryBoltIconSolidEtch,
  },
  "graphite": {
    "thin": BatteryBoltIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BatteryBoltIconDuoRegularJelly,
    "fill-regular": BatteryBoltIconFillRegularJelly,
    "regular": BatteryBoltIconRegularJelly,
  },
  "mosaic": {
    "solid": BatteryBoltIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BatteryBoltIconDuoSolidNotdog,
    "solid": BatteryBoltIconSolidNotdog,
  },
  "pixel": {
    "regular": BatteryBoltIconRegularPixel,
  },
  "sharp": {
    "light": BatteryBoltIconLightSharp,
    "regular": BatteryBoltIconRegularSharp,
    "solid": BatteryBoltIconSolidSharp,
    "thin": BatteryBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": BatteryBoltIconLightSharpDuotone,
    "regular": BatteryBoltIconRegularSharpDuotone,
    "solid": BatteryBoltIconSolidSharpDuotone,
    "thin": BatteryBoltIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BatteryBoltIconDuoRegularSlab,
    "press-duo-regular": BatteryBoltIconPressDuoRegularSlab,
    "press-regular": BatteryBoltIconPressRegularSlab,
    "regular": BatteryBoltIconRegularSlab,
  },
  "thumbprint": {
    "light": BatteryBoltIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BatteryBoltIconDuoSemiboldUtility,
    "fill-semibold": BatteryBoltIconFillSemiboldUtility,
    "semibold": BatteryBoltIconSemiboldUtility,
  },
  "vellum": {
    "solid": BatteryBoltIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BatteryBoltIconSemiboldWhiteboard,
  },
};

export const BatteryBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
