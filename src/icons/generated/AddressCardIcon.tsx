import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AddressCardIconRegular as AddressCardIconRegularChisel } from "../static/chisel/a.js";
import { AddressCardIconLight as AddressCardIconLightClassic, AddressCardIconRegular as AddressCardIconRegularClassic, AddressCardIconSolid as AddressCardIconSolidClassic, AddressCardIconThin as AddressCardIconThinClassic } from "../static/classic/a.js";
import { AddressCardIconDefault as AddressCardIconDefaultDuotone, AddressCardIconLight as AddressCardIconLightDuotone, AddressCardIconRegular as AddressCardIconRegularDuotone, AddressCardIconThin as AddressCardIconThinDuotone } from "../static/duotone/a.js";
import { AddressCardIconSolid as AddressCardIconSolidEtch } from "../static/etch/a.js";
import { AddressCardIconThin as AddressCardIconThinGraphite } from "../static/graphite/a.js";
import { AddressCardIconDuoRegular as AddressCardIconDuoRegularJelly, AddressCardIconFillRegular as AddressCardIconFillRegularJelly, AddressCardIconRegular as AddressCardIconRegularJelly } from "../static/jelly/a.js";
import { AddressCardIconSolid as AddressCardIconSolidMosaic } from "../static/mosaic/a.js";
import { AddressCardIconDuoSolid as AddressCardIconDuoSolidNotdog, AddressCardIconSolid as AddressCardIconSolidNotdog } from "../static/notdog/a.js";
import { AddressCardIconRegular as AddressCardIconRegularPixel } from "../static/pixel/a.js";
import { AddressCardIconLight as AddressCardIconLightSharp, AddressCardIconRegular as AddressCardIconRegularSharp, AddressCardIconSolid as AddressCardIconSolidSharp, AddressCardIconThin as AddressCardIconThinSharp } from "../static/sharp/a.js";
import { AddressCardIconLight as AddressCardIconLightSharpDuotone, AddressCardIconRegular as AddressCardIconRegularSharpDuotone, AddressCardIconSolid as AddressCardIconSolidSharpDuotone, AddressCardIconThin as AddressCardIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AddressCardIconDuoRegular as AddressCardIconDuoRegularSlab, AddressCardIconPressDuoRegular as AddressCardIconPressDuoRegularSlab, AddressCardIconPressRegular as AddressCardIconPressRegularSlab, AddressCardIconRegular as AddressCardIconRegularSlab } from "../static/slab/a.js";
import { AddressCardIconLight as AddressCardIconLightThumbprint } from "../static/thumbprint/a.js";
import { AddressCardIconSolid as AddressCardIconSolidVellum } from "../static/vellum/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": AddressCardIconRegularChisel,
  },
  "classic": {
    "light": AddressCardIconLightClassic,
    "regular": AddressCardIconRegularClassic,
    "solid": AddressCardIconSolidClassic,
    "thin": AddressCardIconThinClassic,
  },
  "duotone": {
    "default": AddressCardIconDefaultDuotone,
    "light": AddressCardIconLightDuotone,
    "regular": AddressCardIconRegularDuotone,
    "thin": AddressCardIconThinDuotone,
  },
  "etch": {
    "solid": AddressCardIconSolidEtch,
  },
  "graphite": {
    "thin": AddressCardIconThinGraphite,
  },
  "jelly": {
    "duo-regular": AddressCardIconDuoRegularJelly,
    "fill-regular": AddressCardIconFillRegularJelly,
    "regular": AddressCardIconRegularJelly,
  },
  "mosaic": {
    "solid": AddressCardIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": AddressCardIconDuoSolidNotdog,
    "solid": AddressCardIconSolidNotdog,
  },
  "pixel": {
    "regular": AddressCardIconRegularPixel,
  },
  "sharp": {
    "light": AddressCardIconLightSharp,
    "regular": AddressCardIconRegularSharp,
    "solid": AddressCardIconSolidSharp,
    "thin": AddressCardIconThinSharp,
  },
  "sharp-duotone": {
    "light": AddressCardIconLightSharpDuotone,
    "regular": AddressCardIconRegularSharpDuotone,
    "solid": AddressCardIconSolidSharpDuotone,
    "thin": AddressCardIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": AddressCardIconDuoRegularSlab,
    "press-duo-regular": AddressCardIconPressDuoRegularSlab,
    "press-regular": AddressCardIconPressRegularSlab,
    "regular": AddressCardIconRegularSlab,
  },
  "thumbprint": {
    "light": AddressCardIconLightThumbprint,
  },
  "vellum": {
    "solid": AddressCardIconSolidVellum,
  },
};

export const AddressCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
