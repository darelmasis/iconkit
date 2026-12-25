import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DesktopIconRegular as DesktopIconRegularChisel } from "../static/chisel/d.js";
import { DesktopIconLight as DesktopIconLightClassic, DesktopIconRegular as DesktopIconRegularClassic, DesktopIconSolid as DesktopIconSolidClassic, DesktopIconThin as DesktopIconThinClassic } from "../static/classic/d.js";
import { DesktopIconDefault as DesktopIconDefaultDuotone, DesktopIconLight as DesktopIconLightDuotone, DesktopIconRegular as DesktopIconRegularDuotone, DesktopIconThin as DesktopIconThinDuotone } from "../static/duotone/d.js";
import { DesktopIconSolid as DesktopIconSolidEtch } from "../static/etch/d.js";
import { DesktopIconThin as DesktopIconThinGraphite } from "../static/graphite/d.js";
import { DesktopIconDuoRegular as DesktopIconDuoRegularJelly, DesktopIconFillRegular as DesktopIconFillRegularJelly, DesktopIconRegular as DesktopIconRegularJelly } from "../static/jelly/d.js";
import { DesktopIconSolid as DesktopIconSolidMosaic } from "../static/mosaic/d.js";
import { DesktopIconDuoSolid as DesktopIconDuoSolidNotdog, DesktopIconSolid as DesktopIconSolidNotdog } from "../static/notdog/d.js";
import { DesktopIconRegular as DesktopIconRegularPixel } from "../static/pixel/d.js";
import { DesktopIconLight as DesktopIconLightSharp, DesktopIconRegular as DesktopIconRegularSharp, DesktopIconSolid as DesktopIconSolidSharp, DesktopIconThin as DesktopIconThinSharp } from "../static/sharp/d.js";
import { DesktopIconLight as DesktopIconLightSharpDuotone, DesktopIconRegular as DesktopIconRegularSharpDuotone, DesktopIconSolid as DesktopIconSolidSharpDuotone, DesktopIconThin as DesktopIconThinSharpDuotone } from "../static/sharp-duotone/d.js";
import { DesktopIconDuoRegular as DesktopIconDuoRegularSlab, DesktopIconPressDuoRegular as DesktopIconPressDuoRegularSlab, DesktopIconPressRegular as DesktopIconPressRegularSlab, DesktopIconRegular as DesktopIconRegularSlab } from "../static/slab/d.js";
import { DesktopIconLight as DesktopIconLightThumbprint } from "../static/thumbprint/d.js";
import { DesktopIconSolid as DesktopIconSolidVellum } from "../static/vellum/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": DesktopIconRegularChisel,
  },
  "classic": {
    "light": DesktopIconLightClassic,
    "regular": DesktopIconRegularClassic,
    "solid": DesktopIconSolidClassic,
    "thin": DesktopIconThinClassic,
  },
  "duotone": {
    "default": DesktopIconDefaultDuotone,
    "light": DesktopIconLightDuotone,
    "regular": DesktopIconRegularDuotone,
    "thin": DesktopIconThinDuotone,
  },
  "etch": {
    "solid": DesktopIconSolidEtch,
  },
  "graphite": {
    "thin": DesktopIconThinGraphite,
  },
  "jelly": {
    "duo-regular": DesktopIconDuoRegularJelly,
    "fill-regular": DesktopIconFillRegularJelly,
    "regular": DesktopIconRegularJelly,
  },
  "mosaic": {
    "solid": DesktopIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": DesktopIconDuoSolidNotdog,
    "solid": DesktopIconSolidNotdog,
  },
  "pixel": {
    "regular": DesktopIconRegularPixel,
  },
  "sharp": {
    "light": DesktopIconLightSharp,
    "regular": DesktopIconRegularSharp,
    "solid": DesktopIconSolidSharp,
    "thin": DesktopIconThinSharp,
  },
  "sharp-duotone": {
    "light": DesktopIconLightSharpDuotone,
    "regular": DesktopIconRegularSharpDuotone,
    "solid": DesktopIconSolidSharpDuotone,
    "thin": DesktopIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": DesktopIconDuoRegularSlab,
    "press-duo-regular": DesktopIconPressDuoRegularSlab,
    "press-regular": DesktopIconPressRegularSlab,
    "regular": DesktopIconRegularSlab,
  },
  "thumbprint": {
    "light": DesktopIconLightThumbprint,
  },
  "vellum": {
    "solid": DesktopIconSolidVellum,
  },
};

export const DesktopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
