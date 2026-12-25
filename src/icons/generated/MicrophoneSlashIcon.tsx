import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MicrophoneSlashIconRegular as MicrophoneSlashIconRegularChisel } from "../static/chisel/m.js";
import { MicrophoneSlashIconLight as MicrophoneSlashIconLightClassic, MicrophoneSlashIconRegular as MicrophoneSlashIconRegularClassic, MicrophoneSlashIconSolid as MicrophoneSlashIconSolidClassic, MicrophoneSlashIconThin as MicrophoneSlashIconThinClassic } from "../static/classic/m.js";
import { MicrophoneSlashIconDefault as MicrophoneSlashIconDefaultDuotone, MicrophoneSlashIconLight as MicrophoneSlashIconLightDuotone, MicrophoneSlashIconRegular as MicrophoneSlashIconRegularDuotone, MicrophoneSlashIconThin as MicrophoneSlashIconThinDuotone } from "../static/duotone/m.js";
import { MicrophoneSlashIconSolid as MicrophoneSlashIconSolidEtch } from "../static/etch/m.js";
import { MicrophoneSlashIconThin as MicrophoneSlashIconThinGraphite } from "../static/graphite/m.js";
import { MicrophoneSlashIconDuoRegular as MicrophoneSlashIconDuoRegularJelly, MicrophoneSlashIconFillRegular as MicrophoneSlashIconFillRegularJelly, MicrophoneSlashIconRegular as MicrophoneSlashIconRegularJelly } from "../static/jelly/m.js";
import { MicrophoneSlashIconSolid as MicrophoneSlashIconSolidMosaic } from "../static/mosaic/m.js";
import { MicrophoneSlashIconDuoSolid as MicrophoneSlashIconDuoSolidNotdog, MicrophoneSlashIconSolid as MicrophoneSlashIconSolidNotdog } from "../static/notdog/m.js";
import { MicrophoneSlashIconRegular as MicrophoneSlashIconRegularPixel } from "../static/pixel/m.js";
import { MicrophoneSlashIconLight as MicrophoneSlashIconLightSharp, MicrophoneSlashIconRegular as MicrophoneSlashIconRegularSharp, MicrophoneSlashIconSolid as MicrophoneSlashIconSolidSharp, MicrophoneSlashIconThin as MicrophoneSlashIconThinSharp } from "../static/sharp/m.js";
import { MicrophoneSlashIconLight as MicrophoneSlashIconLightSharpDuotone, MicrophoneSlashIconRegular as MicrophoneSlashIconRegularSharpDuotone, MicrophoneSlashIconSolid as MicrophoneSlashIconSolidSharpDuotone, MicrophoneSlashIconThin as MicrophoneSlashIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MicrophoneSlashIconDuoRegular as MicrophoneSlashIconDuoRegularSlab, MicrophoneSlashIconPressDuoRegular as MicrophoneSlashIconPressDuoRegularSlab, MicrophoneSlashIconPressRegular as MicrophoneSlashIconPressRegularSlab, MicrophoneSlashIconRegular as MicrophoneSlashIconRegularSlab } from "../static/slab/m.js";
import { MicrophoneSlashIconLight as MicrophoneSlashIconLightThumbprint } from "../static/thumbprint/m.js";
import { MicrophoneSlashIconDuoSemibold as MicrophoneSlashIconDuoSemiboldUtility, MicrophoneSlashIconFillSemibold as MicrophoneSlashIconFillSemiboldUtility, MicrophoneSlashIconSemibold as MicrophoneSlashIconSemiboldUtility } from "../static/utility/m.js";
import { MicrophoneSlashIconSolid as MicrophoneSlashIconSolidVellum } from "../static/vellum/m.js";
import { MicrophoneSlashIconSemibold as MicrophoneSlashIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": MicrophoneSlashIconRegularChisel,
  },
  "classic": {
    "light": MicrophoneSlashIconLightClassic,
    "regular": MicrophoneSlashIconRegularClassic,
    "solid": MicrophoneSlashIconSolidClassic,
    "thin": MicrophoneSlashIconThinClassic,
  },
  "duotone": {
    "default": MicrophoneSlashIconDefaultDuotone,
    "light": MicrophoneSlashIconLightDuotone,
    "regular": MicrophoneSlashIconRegularDuotone,
    "thin": MicrophoneSlashIconThinDuotone,
  },
  "etch": {
    "solid": MicrophoneSlashIconSolidEtch,
  },
  "graphite": {
    "thin": MicrophoneSlashIconThinGraphite,
  },
  "jelly": {
    "duo-regular": MicrophoneSlashIconDuoRegularJelly,
    "fill-regular": MicrophoneSlashIconFillRegularJelly,
    "regular": MicrophoneSlashIconRegularJelly,
  },
  "mosaic": {
    "solid": MicrophoneSlashIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": MicrophoneSlashIconDuoSolidNotdog,
    "solid": MicrophoneSlashIconSolidNotdog,
  },
  "pixel": {
    "regular": MicrophoneSlashIconRegularPixel,
  },
  "sharp": {
    "light": MicrophoneSlashIconLightSharp,
    "regular": MicrophoneSlashIconRegularSharp,
    "solid": MicrophoneSlashIconSolidSharp,
    "thin": MicrophoneSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": MicrophoneSlashIconLightSharpDuotone,
    "regular": MicrophoneSlashIconRegularSharpDuotone,
    "solid": MicrophoneSlashIconSolidSharpDuotone,
    "thin": MicrophoneSlashIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": MicrophoneSlashIconDuoRegularSlab,
    "press-duo-regular": MicrophoneSlashIconPressDuoRegularSlab,
    "press-regular": MicrophoneSlashIconPressRegularSlab,
    "regular": MicrophoneSlashIconRegularSlab,
  },
  "thumbprint": {
    "light": MicrophoneSlashIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": MicrophoneSlashIconDuoSemiboldUtility,
    "fill-semibold": MicrophoneSlashIconFillSemiboldUtility,
    "semibold": MicrophoneSlashIconSemiboldUtility,
  },
  "vellum": {
    "solid": MicrophoneSlashIconSolidVellum,
  },
  "whiteboard": {
    "semibold": MicrophoneSlashIconSemiboldWhiteboard,
  },
};

export const MicrophoneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
