import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignalAltIconLight as SignalAltIconLightClassic, SignalAltIconRegular as SignalAltIconRegularClassic, SignalAltIconSolid as SignalAltIconSolidClassic, SignalAltIconThin as SignalAltIconThinClassic } from "../static/classic/s.js";
import { SignalAltIconDefault as SignalAltIconDefaultDuotone, SignalAltIconLight as SignalAltIconLightDuotone, SignalAltIconRegular as SignalAltIconRegularDuotone, SignalAltIconThin as SignalAltIconThinDuotone } from "../static/duotone/s.js";
import { SignalAltIconSolid as SignalAltIconSolidEtch } from "../static/etch/s.js";
import { SignalAltIconThin as SignalAltIconThinGraphite } from "../static/graphite/s.js";
import { SignalAltIconDuoRegular as SignalAltIconDuoRegularJelly, SignalAltIconFillRegular as SignalAltIconFillRegularJelly, SignalAltIconRegular as SignalAltIconRegularJelly } from "../static/jelly/s.js";
import { SignalAltIconSolid as SignalAltIconSolidMosaic } from "../static/mosaic/s.js";
import { SignalAltIconDuoSolid as SignalAltIconDuoSolidNotdog, SignalAltIconSolid as SignalAltIconSolidNotdog } from "../static/notdog/s.js";
import { SignalAltIconRegular as SignalAltIconRegularPixel } from "../static/pixel/s.js";
import { SignalAltIconLight as SignalAltIconLightSharp, SignalAltIconRegular as SignalAltIconRegularSharp, SignalAltIconSolid as SignalAltIconSolidSharp, SignalAltIconThin as SignalAltIconThinSharp } from "../static/sharp/s.js";
import { SignalAltIconLight as SignalAltIconLightSharpDuotone, SignalAltIconRegular as SignalAltIconRegularSharpDuotone, SignalAltIconSolid as SignalAltIconSolidSharpDuotone, SignalAltIconThin as SignalAltIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SignalAltIconDuoRegular as SignalAltIconDuoRegularSlab, SignalAltIconPressDuoRegular as SignalAltIconPressDuoRegularSlab, SignalAltIconPressRegular as SignalAltIconPressRegularSlab, SignalAltIconRegular as SignalAltIconRegularSlab } from "../static/slab/s.js";
import { SignalAltIconSolid as SignalAltIconSolidVellum } from "../static/vellum/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SignalAltIconLightClassic,
    "regular": SignalAltIconRegularClassic,
    "solid": SignalAltIconSolidClassic,
    "thin": SignalAltIconThinClassic,
  },
  "duotone": {
    "default": SignalAltIconDefaultDuotone,
    "light": SignalAltIconLightDuotone,
    "regular": SignalAltIconRegularDuotone,
    "thin": SignalAltIconThinDuotone,
  },
  "etch": {
    "solid": SignalAltIconSolidEtch,
  },
  "graphite": {
    "thin": SignalAltIconThinGraphite,
  },
  "jelly": {
    "duo-regular": SignalAltIconDuoRegularJelly,
    "fill-regular": SignalAltIconFillRegularJelly,
    "regular": SignalAltIconRegularJelly,
  },
  "mosaic": {
    "solid": SignalAltIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": SignalAltIconDuoSolidNotdog,
    "solid": SignalAltIconSolidNotdog,
  },
  "pixel": {
    "regular": SignalAltIconRegularPixel,
  },
  "sharp": {
    "light": SignalAltIconLightSharp,
    "regular": SignalAltIconRegularSharp,
    "solid": SignalAltIconSolidSharp,
    "thin": SignalAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": SignalAltIconLightSharpDuotone,
    "regular": SignalAltIconRegularSharpDuotone,
    "solid": SignalAltIconSolidSharpDuotone,
    "thin": SignalAltIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": SignalAltIconDuoRegularSlab,
    "press-duo-regular": SignalAltIconPressDuoRegularSlab,
    "press-regular": SignalAltIconPressRegularSlab,
    "regular": SignalAltIconRegularSlab,
  },
  "vellum": {
    "solid": SignalAltIconSolidVellum,
  },
};

export const SignalAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
