import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightbulbIconRegular as LightbulbIconRegularChisel } from "../static/chisel/l.js";
import { LightbulbIconLight as LightbulbIconLightClassic, LightbulbIconRegular as LightbulbIconRegularClassic, LightbulbIconSolid as LightbulbIconSolidClassic, LightbulbIconThin as LightbulbIconThinClassic } from "../static/classic/l.js";
import { LightbulbIconDefault as LightbulbIconDefaultDuotone, LightbulbIconLight as LightbulbIconLightDuotone, LightbulbIconRegular as LightbulbIconRegularDuotone, LightbulbIconThin as LightbulbIconThinDuotone } from "../static/duotone/l.js";
import { LightbulbIconSolid as LightbulbIconSolidEtch } from "../static/etch/l.js";
import { LightbulbIconThin as LightbulbIconThinGraphite } from "../static/graphite/l.js";
import { LightbulbIconDuoRegular as LightbulbIconDuoRegularJelly, LightbulbIconFillRegular as LightbulbIconFillRegularJelly, LightbulbIconRegular as LightbulbIconRegularJelly } from "../static/jelly/l.js";
import { LightbulbIconSolid as LightbulbIconSolidMosaic } from "../static/mosaic/l.js";
import { LightbulbIconDuoSolid as LightbulbIconDuoSolidNotdog, LightbulbIconSolid as LightbulbIconSolidNotdog } from "../static/notdog/l.js";
import { LightbulbIconRegular as LightbulbIconRegularPixel } from "../static/pixel/l.js";
import { LightbulbIconLight as LightbulbIconLightSharp, LightbulbIconRegular as LightbulbIconRegularSharp, LightbulbIconSolid as LightbulbIconSolidSharp, LightbulbIconThin as LightbulbIconThinSharp } from "../static/sharp/l.js";
import { LightbulbIconLight as LightbulbIconLightSharpDuotone, LightbulbIconRegular as LightbulbIconRegularSharpDuotone, LightbulbIconSolid as LightbulbIconSolidSharpDuotone, LightbulbIconThin as LightbulbIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LightbulbIconDuoRegular as LightbulbIconDuoRegularSlab, LightbulbIconPressDuoRegular as LightbulbIconPressDuoRegularSlab, LightbulbIconPressRegular as LightbulbIconPressRegularSlab, LightbulbIconRegular as LightbulbIconRegularSlab } from "../static/slab/l.js";
import { LightbulbIconLight as LightbulbIconLightThumbprint } from "../static/thumbprint/l.js";
import { LightbulbIconDuoSemibold as LightbulbIconDuoSemiboldUtility, LightbulbIconFillSemibold as LightbulbIconFillSemiboldUtility, LightbulbIconSemibold as LightbulbIconSemiboldUtility } from "../static/utility/l.js";
import { LightbulbIconSolid as LightbulbIconSolidVellum } from "../static/vellum/l.js";
import { LightbulbIconSemibold as LightbulbIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": LightbulbIconRegularChisel,
  },
  "classic": {
    "light": LightbulbIconLightClassic,
    "regular": LightbulbIconRegularClassic,
    "solid": LightbulbIconSolidClassic,
    "thin": LightbulbIconThinClassic,
  },
  "duotone": {
    "default": LightbulbIconDefaultDuotone,
    "light": LightbulbIconLightDuotone,
    "regular": LightbulbIconRegularDuotone,
    "thin": LightbulbIconThinDuotone,
  },
  "etch": {
    "solid": LightbulbIconSolidEtch,
  },
  "graphite": {
    "thin": LightbulbIconThinGraphite,
  },
  "jelly": {
    "duo-regular": LightbulbIconDuoRegularJelly,
    "fill-regular": LightbulbIconFillRegularJelly,
    "regular": LightbulbIconRegularJelly,
  },
  "mosaic": {
    "solid": LightbulbIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": LightbulbIconDuoSolidNotdog,
    "solid": LightbulbIconSolidNotdog,
  },
  "pixel": {
    "regular": LightbulbIconRegularPixel,
  },
  "sharp": {
    "light": LightbulbIconLightSharp,
    "regular": LightbulbIconRegularSharp,
    "solid": LightbulbIconSolidSharp,
    "thin": LightbulbIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightbulbIconLightSharpDuotone,
    "regular": LightbulbIconRegularSharpDuotone,
    "solid": LightbulbIconSolidSharpDuotone,
    "thin": LightbulbIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": LightbulbIconDuoRegularSlab,
    "press-duo-regular": LightbulbIconPressDuoRegularSlab,
    "press-regular": LightbulbIconPressRegularSlab,
    "regular": LightbulbIconRegularSlab,
  },
  "thumbprint": {
    "light": LightbulbIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": LightbulbIconDuoSemiboldUtility,
    "fill-semibold": LightbulbIconFillSemiboldUtility,
    "semibold": LightbulbIconSemiboldUtility,
  },
  "vellum": {
    "solid": LightbulbIconSolidVellum,
  },
  "whiteboard": {
    "semibold": LightbulbIconSemiboldWhiteboard,
  },
};

export const LightbulbIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
