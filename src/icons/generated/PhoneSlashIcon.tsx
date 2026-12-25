import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneSlashIconRegular as PhoneSlashIconRegularChisel } from "../static/chisel/p.js";
import { PhoneSlashIconLight as PhoneSlashIconLightClassic, PhoneSlashIconRegular as PhoneSlashIconRegularClassic, PhoneSlashIconSolid as PhoneSlashIconSolidClassic, PhoneSlashIconThin as PhoneSlashIconThinClassic } from "../static/classic/p.js";
import { PhoneSlashIconDefault as PhoneSlashIconDefaultDuotone, PhoneSlashIconLight as PhoneSlashIconLightDuotone, PhoneSlashIconRegular as PhoneSlashIconRegularDuotone, PhoneSlashIconThin as PhoneSlashIconThinDuotone } from "../static/duotone/p.js";
import { PhoneSlashIconSolid as PhoneSlashIconSolidEtch } from "../static/etch/p.js";
import { PhoneSlashIconThin as PhoneSlashIconThinGraphite } from "../static/graphite/p.js";
import { PhoneSlashIconDuoRegular as PhoneSlashIconDuoRegularJelly, PhoneSlashIconFillRegular as PhoneSlashIconFillRegularJelly, PhoneSlashIconRegular as PhoneSlashIconRegularJelly } from "../static/jelly/p.js";
import { PhoneSlashIconSolid as PhoneSlashIconSolidMosaic } from "../static/mosaic/p.js";
import { PhoneSlashIconDuoSolid as PhoneSlashIconDuoSolidNotdog, PhoneSlashIconSolid as PhoneSlashIconSolidNotdog } from "../static/notdog/p.js";
import { PhoneSlashIconRegular as PhoneSlashIconRegularPixel } from "../static/pixel/p.js";
import { PhoneSlashIconLight as PhoneSlashIconLightSharp, PhoneSlashIconRegular as PhoneSlashIconRegularSharp, PhoneSlashIconSolid as PhoneSlashIconSolidSharp, PhoneSlashIconThin as PhoneSlashIconThinSharp } from "../static/sharp/p.js";
import { PhoneSlashIconLight as PhoneSlashIconLightSharpDuotone, PhoneSlashIconRegular as PhoneSlashIconRegularSharpDuotone, PhoneSlashIconSolid as PhoneSlashIconSolidSharpDuotone, PhoneSlashIconThin as PhoneSlashIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PhoneSlashIconDuoRegular as PhoneSlashIconDuoRegularSlab, PhoneSlashIconPressDuoRegular as PhoneSlashIconPressDuoRegularSlab, PhoneSlashIconPressRegular as PhoneSlashIconPressRegularSlab, PhoneSlashIconRegular as PhoneSlashIconRegularSlab } from "../static/slab/p.js";
import { PhoneSlashIconLight as PhoneSlashIconLightThumbprint } from "../static/thumbprint/p.js";
import { PhoneSlashIconDuoSemibold as PhoneSlashIconDuoSemiboldUtility, PhoneSlashIconFillSemibold as PhoneSlashIconFillSemiboldUtility, PhoneSlashIconSemibold as PhoneSlashIconSemiboldUtility } from "../static/utility/p.js";
import { PhoneSlashIconSolid as PhoneSlashIconSolidVellum } from "../static/vellum/p.js";
import { PhoneSlashIconSemibold as PhoneSlashIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": PhoneSlashIconRegularChisel,
  },
  "classic": {
    "light": PhoneSlashIconLightClassic,
    "regular": PhoneSlashIconRegularClassic,
    "solid": PhoneSlashIconSolidClassic,
    "thin": PhoneSlashIconThinClassic,
  },
  "duotone": {
    "default": PhoneSlashIconDefaultDuotone,
    "light": PhoneSlashIconLightDuotone,
    "regular": PhoneSlashIconRegularDuotone,
    "thin": PhoneSlashIconThinDuotone,
  },
  "etch": {
    "solid": PhoneSlashIconSolidEtch,
  },
  "graphite": {
    "thin": PhoneSlashIconThinGraphite,
  },
  "jelly": {
    "duo-regular": PhoneSlashIconDuoRegularJelly,
    "fill-regular": PhoneSlashIconFillRegularJelly,
    "regular": PhoneSlashIconRegularJelly,
  },
  "mosaic": {
    "solid": PhoneSlashIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": PhoneSlashIconDuoSolidNotdog,
    "solid": PhoneSlashIconSolidNotdog,
  },
  "pixel": {
    "regular": PhoneSlashIconRegularPixel,
  },
  "sharp": {
    "light": PhoneSlashIconLightSharp,
    "regular": PhoneSlashIconRegularSharp,
    "solid": PhoneSlashIconSolidSharp,
    "thin": PhoneSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneSlashIconLightSharpDuotone,
    "regular": PhoneSlashIconRegularSharpDuotone,
    "solid": PhoneSlashIconSolidSharpDuotone,
    "thin": PhoneSlashIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": PhoneSlashIconDuoRegularSlab,
    "press-duo-regular": PhoneSlashIconPressDuoRegularSlab,
    "press-regular": PhoneSlashIconPressRegularSlab,
    "regular": PhoneSlashIconRegularSlab,
  },
  "thumbprint": {
    "light": PhoneSlashIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": PhoneSlashIconDuoSemiboldUtility,
    "fill-semibold": PhoneSlashIconFillSemiboldUtility,
    "semibold": PhoneSlashIconSemiboldUtility,
  },
  "vellum": {
    "solid": PhoneSlashIconSolidVellum,
  },
  "whiteboard": {
    "semibold": PhoneSlashIconSemiboldWhiteboard,
  },
};

export const PhoneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
