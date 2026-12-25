import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VolumeSlashIconRegular as VolumeSlashIconRegularChisel } from "../static/chisel/v.js";
import { VolumeSlashIconLight as VolumeSlashIconLightClassic, VolumeSlashIconRegular as VolumeSlashIconRegularClassic, VolumeSlashIconSolid as VolumeSlashIconSolidClassic, VolumeSlashIconThin as VolumeSlashIconThinClassic } from "../static/classic/v.js";
import { VolumeSlashIconDefault as VolumeSlashIconDefaultDuotone, VolumeSlashIconLight as VolumeSlashIconLightDuotone, VolumeSlashIconRegular as VolumeSlashIconRegularDuotone, VolumeSlashIconThin as VolumeSlashIconThinDuotone } from "../static/duotone/v.js";
import { VolumeSlashIconSolid as VolumeSlashIconSolidEtch } from "../static/etch/v.js";
import { VolumeSlashIconThin as VolumeSlashIconThinGraphite } from "../static/graphite/v.js";
import { VolumeSlashIconDuoRegular as VolumeSlashIconDuoRegularJelly, VolumeSlashIconFillRegular as VolumeSlashIconFillRegularJelly, VolumeSlashIconRegular as VolumeSlashIconRegularJelly } from "../static/jelly/v.js";
import { VolumeSlashIconSolid as VolumeSlashIconSolidMosaic } from "../static/mosaic/v.js";
import { VolumeSlashIconDuoSolid as VolumeSlashIconDuoSolidNotdog, VolumeSlashIconSolid as VolumeSlashIconSolidNotdog } from "../static/notdog/v.js";
import { VolumeSlashIconRegular as VolumeSlashIconRegularPixel } from "../static/pixel/v.js";
import { VolumeSlashIconLight as VolumeSlashIconLightSharp, VolumeSlashIconRegular as VolumeSlashIconRegularSharp, VolumeSlashIconSolid as VolumeSlashIconSolidSharp, VolumeSlashIconThin as VolumeSlashIconThinSharp } from "../static/sharp/v.js";
import { VolumeSlashIconLight as VolumeSlashIconLightSharpDuotone, VolumeSlashIconRegular as VolumeSlashIconRegularSharpDuotone, VolumeSlashIconSolid as VolumeSlashIconSolidSharpDuotone, VolumeSlashIconThin as VolumeSlashIconThinSharpDuotone } from "../static/sharp-duotone/v.js";
import { VolumeSlashIconDuoRegular as VolumeSlashIconDuoRegularSlab, VolumeSlashIconPressDuoRegular as VolumeSlashIconPressDuoRegularSlab, VolumeSlashIconPressRegular as VolumeSlashIconPressRegularSlab, VolumeSlashIconRegular as VolumeSlashIconRegularSlab } from "../static/slab/v.js";
import { VolumeSlashIconLight as VolumeSlashIconLightThumbprint } from "../static/thumbprint/v.js";
import { VolumeSlashIconDuoSemibold as VolumeSlashIconDuoSemiboldUtility, VolumeSlashIconFillSemibold as VolumeSlashIconFillSemiboldUtility, VolumeSlashIconSemibold as VolumeSlashIconSemiboldUtility } from "../static/utility/v.js";
import { VolumeSlashIconSolid as VolumeSlashIconSolidVellum } from "../static/vellum/v.js";
import { VolumeSlashIconSemibold as VolumeSlashIconSemiboldWhiteboard } from "../static/whiteboard/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": VolumeSlashIconRegularChisel,
  },
  "classic": {
    "light": VolumeSlashIconLightClassic,
    "regular": VolumeSlashIconRegularClassic,
    "solid": VolumeSlashIconSolidClassic,
    "thin": VolumeSlashIconThinClassic,
  },
  "duotone": {
    "default": VolumeSlashIconDefaultDuotone,
    "light": VolumeSlashIconLightDuotone,
    "regular": VolumeSlashIconRegularDuotone,
    "thin": VolumeSlashIconThinDuotone,
  },
  "etch": {
    "solid": VolumeSlashIconSolidEtch,
  },
  "graphite": {
    "thin": VolumeSlashIconThinGraphite,
  },
  "jelly": {
    "duo-regular": VolumeSlashIconDuoRegularJelly,
    "fill-regular": VolumeSlashIconFillRegularJelly,
    "regular": VolumeSlashIconRegularJelly,
  },
  "mosaic": {
    "solid": VolumeSlashIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": VolumeSlashIconDuoSolidNotdog,
    "solid": VolumeSlashIconSolidNotdog,
  },
  "pixel": {
    "regular": VolumeSlashIconRegularPixel,
  },
  "sharp": {
    "light": VolumeSlashIconLightSharp,
    "regular": VolumeSlashIconRegularSharp,
    "solid": VolumeSlashIconSolidSharp,
    "thin": VolumeSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": VolumeSlashIconLightSharpDuotone,
    "regular": VolumeSlashIconRegularSharpDuotone,
    "solid": VolumeSlashIconSolidSharpDuotone,
    "thin": VolumeSlashIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": VolumeSlashIconDuoRegularSlab,
    "press-duo-regular": VolumeSlashIconPressDuoRegularSlab,
    "press-regular": VolumeSlashIconPressRegularSlab,
    "regular": VolumeSlashIconRegularSlab,
  },
  "thumbprint": {
    "light": VolumeSlashIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": VolumeSlashIconDuoSemiboldUtility,
    "fill-semibold": VolumeSlashIconFillSemiboldUtility,
    "semibold": VolumeSlashIconSemiboldUtility,
  },
  "vellum": {
    "solid": VolumeSlashIconSolidVellum,
  },
  "whiteboard": {
    "semibold": VolumeSlashIconSemiboldWhiteboard,
  },
};

export const VolumeSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
