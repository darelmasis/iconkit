import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LockIconRegular as LockIconRegularChisel } from "../static/chisel/l.js";
import { LockIconLight as LockIconLightClassic, LockIconRegular as LockIconRegularClassic, LockIconSolid as LockIconSolidClassic, LockIconThin as LockIconThinClassic } from "../static/classic/l.js";
import { LockIconDefault as LockIconDefaultDuotone, LockIconLight as LockIconLightDuotone, LockIconRegular as LockIconRegularDuotone, LockIconThin as LockIconThinDuotone } from "../static/duotone/l.js";
import { LockIconSolid as LockIconSolidEtch } from "../static/etch/l.js";
import { LockIconThin as LockIconThinGraphite } from "../static/graphite/l.js";
import { LockIconDuoRegular as LockIconDuoRegularJelly, LockIconFillRegular as LockIconFillRegularJelly, LockIconRegular as LockIconRegularJelly } from "../static/jelly/l.js";
import { LockIconSolid as LockIconSolidMosaic } from "../static/mosaic/l.js";
import { LockIconDuoSolid as LockIconDuoSolidNotdog, LockIconSolid as LockIconSolidNotdog } from "../static/notdog/l.js";
import { LockIconRegular as LockIconRegularPixel } from "../static/pixel/l.js";
import { LockIconLight as LockIconLightSharp, LockIconRegular as LockIconRegularSharp, LockIconSolid as LockIconSolidSharp, LockIconThin as LockIconThinSharp } from "../static/sharp/l.js";
import { LockIconLight as LockIconLightSharpDuotone, LockIconRegular as LockIconRegularSharpDuotone, LockIconSolid as LockIconSolidSharpDuotone, LockIconThin as LockIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LockIconDuoRegular as LockIconDuoRegularSlab, LockIconPressDuoRegular as LockIconPressDuoRegularSlab, LockIconPressRegular as LockIconPressRegularSlab, LockIconRegular as LockIconRegularSlab } from "../static/slab/l.js";
import { LockIconLight as LockIconLightThumbprint } from "../static/thumbprint/l.js";
import { LockIconDuoSemibold as LockIconDuoSemiboldUtility, LockIconFillSemibold as LockIconFillSemiboldUtility, LockIconSemibold as LockIconSemiboldUtility } from "../static/utility/l.js";
import { LockIconSolid as LockIconSolidVellum } from "../static/vellum/l.js";
import { LockIconSemibold as LockIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": LockIconRegularChisel,
  },
  "classic": {
    "light": LockIconLightClassic,
    "regular": LockIconRegularClassic,
    "solid": LockIconSolidClassic,
    "thin": LockIconThinClassic,
  },
  "duotone": {
    "default": LockIconDefaultDuotone,
    "light": LockIconLightDuotone,
    "regular": LockIconRegularDuotone,
    "thin": LockIconThinDuotone,
  },
  "etch": {
    "solid": LockIconSolidEtch,
  },
  "graphite": {
    "thin": LockIconThinGraphite,
  },
  "jelly": {
    "duo-regular": LockIconDuoRegularJelly,
    "fill-regular": LockIconFillRegularJelly,
    "regular": LockIconRegularJelly,
  },
  "mosaic": {
    "solid": LockIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": LockIconDuoSolidNotdog,
    "solid": LockIconSolidNotdog,
  },
  "pixel": {
    "regular": LockIconRegularPixel,
  },
  "sharp": {
    "light": LockIconLightSharp,
    "regular": LockIconRegularSharp,
    "solid": LockIconSolidSharp,
    "thin": LockIconThinSharp,
  },
  "sharp-duotone": {
    "light": LockIconLightSharpDuotone,
    "regular": LockIconRegularSharpDuotone,
    "solid": LockIconSolidSharpDuotone,
    "thin": LockIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": LockIconDuoRegularSlab,
    "press-duo-regular": LockIconPressDuoRegularSlab,
    "press-regular": LockIconPressRegularSlab,
    "regular": LockIconRegularSlab,
  },
  "thumbprint": {
    "light": LockIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": LockIconDuoSemiboldUtility,
    "fill-semibold": LockIconFillSemiboldUtility,
    "semibold": LockIconSemiboldUtility,
  },
  "vellum": {
    "solid": LockIconSolidVellum,
  },
  "whiteboard": {
    "semibold": LockIconSemiboldWhiteboard,
  },
};

export const LockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
