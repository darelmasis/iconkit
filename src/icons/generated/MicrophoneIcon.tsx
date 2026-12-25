import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MicrophoneIconRegular as MicrophoneIconRegularChisel } from "../static/chisel/m.js";
import { MicrophoneIconLight as MicrophoneIconLightClassic, MicrophoneIconRegular as MicrophoneIconRegularClassic, MicrophoneIconSolid as MicrophoneIconSolidClassic, MicrophoneIconThin as MicrophoneIconThinClassic } from "../static/classic/m.js";
import { MicrophoneIconDefault as MicrophoneIconDefaultDuotone, MicrophoneIconLight as MicrophoneIconLightDuotone, MicrophoneIconRegular as MicrophoneIconRegularDuotone, MicrophoneIconThin as MicrophoneIconThinDuotone } from "../static/duotone/m.js";
import { MicrophoneIconSolid as MicrophoneIconSolidEtch } from "../static/etch/m.js";
import { MicrophoneIconThin as MicrophoneIconThinGraphite } from "../static/graphite/m.js";
import { MicrophoneIconDuoRegular as MicrophoneIconDuoRegularJelly, MicrophoneIconFillRegular as MicrophoneIconFillRegularJelly, MicrophoneIconRegular as MicrophoneIconRegularJelly } from "../static/jelly/m.js";
import { MicrophoneIconSolid as MicrophoneIconSolidMosaic } from "../static/mosaic/m.js";
import { MicrophoneIconDuoSolid as MicrophoneIconDuoSolidNotdog, MicrophoneIconSolid as MicrophoneIconSolidNotdog } from "../static/notdog/m.js";
import { MicrophoneIconRegular as MicrophoneIconRegularPixel } from "../static/pixel/m.js";
import { MicrophoneIconLight as MicrophoneIconLightSharp, MicrophoneIconRegular as MicrophoneIconRegularSharp, MicrophoneIconSolid as MicrophoneIconSolidSharp, MicrophoneIconThin as MicrophoneIconThinSharp } from "../static/sharp/m.js";
import { MicrophoneIconLight as MicrophoneIconLightSharpDuotone, MicrophoneIconRegular as MicrophoneIconRegularSharpDuotone, MicrophoneIconSolid as MicrophoneIconSolidSharpDuotone, MicrophoneIconThin as MicrophoneIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MicrophoneIconDuoRegular as MicrophoneIconDuoRegularSlab, MicrophoneIconPressDuoRegular as MicrophoneIconPressDuoRegularSlab, MicrophoneIconPressRegular as MicrophoneIconPressRegularSlab, MicrophoneIconRegular as MicrophoneIconRegularSlab } from "../static/slab/m.js";
import { MicrophoneIconLight as MicrophoneIconLightThumbprint } from "../static/thumbprint/m.js";
import { MicrophoneIconDuoSemibold as MicrophoneIconDuoSemiboldUtility, MicrophoneIconFillSemibold as MicrophoneIconFillSemiboldUtility, MicrophoneIconSemibold as MicrophoneIconSemiboldUtility } from "../static/utility/m.js";
import { MicrophoneIconSolid as MicrophoneIconSolidVellum } from "../static/vellum/m.js";
import { MicrophoneIconSemibold as MicrophoneIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": MicrophoneIconRegularChisel,
  },
  "classic": {
    "light": MicrophoneIconLightClassic,
    "regular": MicrophoneIconRegularClassic,
    "solid": MicrophoneIconSolidClassic,
    "thin": MicrophoneIconThinClassic,
  },
  "duotone": {
    "default": MicrophoneIconDefaultDuotone,
    "light": MicrophoneIconLightDuotone,
    "regular": MicrophoneIconRegularDuotone,
    "thin": MicrophoneIconThinDuotone,
  },
  "etch": {
    "solid": MicrophoneIconSolidEtch,
  },
  "graphite": {
    "thin": MicrophoneIconThinGraphite,
  },
  "jelly": {
    "duo-regular": MicrophoneIconDuoRegularJelly,
    "fill-regular": MicrophoneIconFillRegularJelly,
    "regular": MicrophoneIconRegularJelly,
  },
  "mosaic": {
    "solid": MicrophoneIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": MicrophoneIconDuoSolidNotdog,
    "solid": MicrophoneIconSolidNotdog,
  },
  "pixel": {
    "regular": MicrophoneIconRegularPixel,
  },
  "sharp": {
    "light": MicrophoneIconLightSharp,
    "regular": MicrophoneIconRegularSharp,
    "solid": MicrophoneIconSolidSharp,
    "thin": MicrophoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": MicrophoneIconLightSharpDuotone,
    "regular": MicrophoneIconRegularSharpDuotone,
    "solid": MicrophoneIconSolidSharpDuotone,
    "thin": MicrophoneIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": MicrophoneIconDuoRegularSlab,
    "press-duo-regular": MicrophoneIconPressDuoRegularSlab,
    "press-regular": MicrophoneIconPressRegularSlab,
    "regular": MicrophoneIconRegularSlab,
  },
  "thumbprint": {
    "light": MicrophoneIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": MicrophoneIconDuoSemiboldUtility,
    "fill-semibold": MicrophoneIconFillSemiboldUtility,
    "semibold": MicrophoneIconSemiboldUtility,
  },
  "vellum": {
    "solid": MicrophoneIconSolidVellum,
  },
  "whiteboard": {
    "semibold": MicrophoneIconSemiboldWhiteboard,
  },
};

export const MicrophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
