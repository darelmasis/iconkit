import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SkullCrossbonesIconLight as SkullCrossbonesIconLightClassic, SkullCrossbonesIconRegular as SkullCrossbonesIconRegularClassic, SkullCrossbonesIconSolid as SkullCrossbonesIconSolidClassic, SkullCrossbonesIconThin as SkullCrossbonesIconThinClassic } from "../static/classic/s.js";
import { SkullCrossbonesIconDefault as SkullCrossbonesIconDefaultDuotone, SkullCrossbonesIconLight as SkullCrossbonesIconLightDuotone, SkullCrossbonesIconRegular as SkullCrossbonesIconRegularDuotone, SkullCrossbonesIconThin as SkullCrossbonesIconThinDuotone } from "../static/duotone/s.js";
import { SkullCrossbonesIconThin as SkullCrossbonesIconThinGraphite } from "../static/graphite/s.js";
import { SkullCrossbonesIconSolid as SkullCrossbonesIconSolidMosaic } from "../static/mosaic/s.js";
import { SkullCrossbonesIconLight as SkullCrossbonesIconLightSharp, SkullCrossbonesIconRegular as SkullCrossbonesIconRegularSharp, SkullCrossbonesIconSolid as SkullCrossbonesIconSolidSharp, SkullCrossbonesIconThin as SkullCrossbonesIconThinSharp } from "../static/sharp/s.js";
import { SkullCrossbonesIconLight as SkullCrossbonesIconLightSharpDuotone, SkullCrossbonesIconRegular as SkullCrossbonesIconRegularSharpDuotone, SkullCrossbonesIconSolid as SkullCrossbonesIconSolidSharpDuotone, SkullCrossbonesIconThin as SkullCrossbonesIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SkullCrossbonesIconDuoRegular as SkullCrossbonesIconDuoRegularSlab, SkullCrossbonesIconPressDuoRegular as SkullCrossbonesIconPressDuoRegularSlab, SkullCrossbonesIconPressRegular as SkullCrossbonesIconPressRegularSlab, SkullCrossbonesIconRegular as SkullCrossbonesIconRegularSlab } from "../static/slab/s.js";
import { SkullCrossbonesIconDuoSemibold as SkullCrossbonesIconDuoSemiboldUtility, SkullCrossbonesIconFillSemibold as SkullCrossbonesIconFillSemiboldUtility, SkullCrossbonesIconSemibold as SkullCrossbonesIconSemiboldUtility } from "../static/utility/s.js";
import { SkullCrossbonesIconSolid as SkullCrossbonesIconSolidVellum } from "../static/vellum/s.js";
import { SkullCrossbonesIconSemibold as SkullCrossbonesIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SkullCrossbonesIconLightClassic,
    "regular": SkullCrossbonesIconRegularClassic,
    "solid": SkullCrossbonesIconSolidClassic,
    "thin": SkullCrossbonesIconThinClassic,
  },
  "duotone": {
    "default": SkullCrossbonesIconDefaultDuotone,
    "light": SkullCrossbonesIconLightDuotone,
    "regular": SkullCrossbonesIconRegularDuotone,
    "thin": SkullCrossbonesIconThinDuotone,
  },
  "graphite": {
    "thin": SkullCrossbonesIconThinGraphite,
  },
  "mosaic": {
    "solid": SkullCrossbonesIconSolidMosaic,
  },
  "sharp": {
    "light": SkullCrossbonesIconLightSharp,
    "regular": SkullCrossbonesIconRegularSharp,
    "solid": SkullCrossbonesIconSolidSharp,
    "thin": SkullCrossbonesIconThinSharp,
  },
  "sharp-duotone": {
    "light": SkullCrossbonesIconLightSharpDuotone,
    "regular": SkullCrossbonesIconRegularSharpDuotone,
    "solid": SkullCrossbonesIconSolidSharpDuotone,
    "thin": SkullCrossbonesIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": SkullCrossbonesIconDuoRegularSlab,
    "press-duo-regular": SkullCrossbonesIconPressDuoRegularSlab,
    "press-regular": SkullCrossbonesIconPressRegularSlab,
    "regular": SkullCrossbonesIconRegularSlab,
  },
  "utility": {
    "duo-semibold": SkullCrossbonesIconDuoSemiboldUtility,
    "fill-semibold": SkullCrossbonesIconFillSemiboldUtility,
    "semibold": SkullCrossbonesIconSemiboldUtility,
  },
  "vellum": {
    "solid": SkullCrossbonesIconSolidVellum,
  },
  "whiteboard": {
    "semibold": SkullCrossbonesIconSemiboldWhiteboard,
  },
};

export const SkullCrossbonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
