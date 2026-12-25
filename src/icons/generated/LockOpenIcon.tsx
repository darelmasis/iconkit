import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LockOpenIconRegular as LockOpenIconRegularChisel } from "../static/chisel/l.js";
import { LockOpenIconLight as LockOpenIconLightClassic, LockOpenIconRegular as LockOpenIconRegularClassic, LockOpenIconSolid as LockOpenIconSolidClassic, LockOpenIconThin as LockOpenIconThinClassic } from "../static/classic/l.js";
import { LockOpenIconDefault as LockOpenIconDefaultDuotone, LockOpenIconLight as LockOpenIconLightDuotone, LockOpenIconRegular as LockOpenIconRegularDuotone, LockOpenIconThin as LockOpenIconThinDuotone } from "../static/duotone/l.js";
import { LockOpenIconSolid as LockOpenIconSolidEtch } from "../static/etch/l.js";
import { LockOpenIconThin as LockOpenIconThinGraphite } from "../static/graphite/l.js";
import { LockOpenIconDuoRegular as LockOpenIconDuoRegularJelly, LockOpenIconFillRegular as LockOpenIconFillRegularJelly, LockOpenIconRegular as LockOpenIconRegularJelly } from "../static/jelly/l.js";
import { LockOpenIconSolid as LockOpenIconSolidMosaic } from "../static/mosaic/l.js";
import { LockOpenIconDuoSolid as LockOpenIconDuoSolidNotdog, LockOpenIconSolid as LockOpenIconSolidNotdog } from "../static/notdog/l.js";
import { LockOpenIconRegular as LockOpenIconRegularPixel } from "../static/pixel/l.js";
import { LockOpenIconLight as LockOpenIconLightSharp, LockOpenIconRegular as LockOpenIconRegularSharp, LockOpenIconSolid as LockOpenIconSolidSharp, LockOpenIconThin as LockOpenIconThinSharp } from "../static/sharp/l.js";
import { LockOpenIconLight as LockOpenIconLightSharpDuotone, LockOpenIconRegular as LockOpenIconRegularSharpDuotone, LockOpenIconSolid as LockOpenIconSolidSharpDuotone, LockOpenIconThin as LockOpenIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LockOpenIconDuoRegular as LockOpenIconDuoRegularSlab, LockOpenIconPressDuoRegular as LockOpenIconPressDuoRegularSlab, LockOpenIconPressRegular as LockOpenIconPressRegularSlab, LockOpenIconRegular as LockOpenIconRegularSlab } from "../static/slab/l.js";
import { LockOpenIconLight as LockOpenIconLightThumbprint } from "../static/thumbprint/l.js";
import { LockOpenIconDuoSemibold as LockOpenIconDuoSemiboldUtility, LockOpenIconFillSemibold as LockOpenIconFillSemiboldUtility, LockOpenIconSemibold as LockOpenIconSemiboldUtility } from "../static/utility/l.js";
import { LockOpenIconSolid as LockOpenIconSolidVellum } from "../static/vellum/l.js";
import { LockOpenIconSemibold as LockOpenIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": LockOpenIconRegularChisel,
  },
  "classic": {
    "light": LockOpenIconLightClassic,
    "regular": LockOpenIconRegularClassic,
    "solid": LockOpenIconSolidClassic,
    "thin": LockOpenIconThinClassic,
  },
  "duotone": {
    "default": LockOpenIconDefaultDuotone,
    "light": LockOpenIconLightDuotone,
    "regular": LockOpenIconRegularDuotone,
    "thin": LockOpenIconThinDuotone,
  },
  "etch": {
    "solid": LockOpenIconSolidEtch,
  },
  "graphite": {
    "thin": LockOpenIconThinGraphite,
  },
  "jelly": {
    "duo-regular": LockOpenIconDuoRegularJelly,
    "fill-regular": LockOpenIconFillRegularJelly,
    "regular": LockOpenIconRegularJelly,
  },
  "mosaic": {
    "solid": LockOpenIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": LockOpenIconDuoSolidNotdog,
    "solid": LockOpenIconSolidNotdog,
  },
  "pixel": {
    "regular": LockOpenIconRegularPixel,
  },
  "sharp": {
    "light": LockOpenIconLightSharp,
    "regular": LockOpenIconRegularSharp,
    "solid": LockOpenIconSolidSharp,
    "thin": LockOpenIconThinSharp,
  },
  "sharp-duotone": {
    "light": LockOpenIconLightSharpDuotone,
    "regular": LockOpenIconRegularSharpDuotone,
    "solid": LockOpenIconSolidSharpDuotone,
    "thin": LockOpenIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": LockOpenIconDuoRegularSlab,
    "press-duo-regular": LockOpenIconPressDuoRegularSlab,
    "press-regular": LockOpenIconPressRegularSlab,
    "regular": LockOpenIconRegularSlab,
  },
  "thumbprint": {
    "light": LockOpenIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": LockOpenIconDuoSemiboldUtility,
    "fill-semibold": LockOpenIconFillSemiboldUtility,
    "semibold": LockOpenIconSemiboldUtility,
  },
  "vellum": {
    "solid": LockOpenIconSolidVellum,
  },
  "whiteboard": {
    "semibold": LockOpenIconSemiboldWhiteboard,
  },
};

export const LockOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
