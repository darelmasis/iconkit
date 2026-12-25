import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ListIconRegular as ListIconRegularChisel } from "../static/chisel/l.js";
import { ListIconLight as ListIconLightClassic, ListIconRegular as ListIconRegularClassic, ListIconSolid as ListIconSolidClassic, ListIconThin as ListIconThinClassic } from "../static/classic/l.js";
import { ListIconDefault as ListIconDefaultDuotone, ListIconLight as ListIconLightDuotone, ListIconRegular as ListIconRegularDuotone, ListIconThin as ListIconThinDuotone } from "../static/duotone/l.js";
import { ListIconSolid as ListIconSolidEtch } from "../static/etch/l.js";
import { ListIconThin as ListIconThinGraphite } from "../static/graphite/l.js";
import { ListIconDuoRegular as ListIconDuoRegularJelly, ListIconFillRegular as ListIconFillRegularJelly, ListIconRegular as ListIconRegularJelly } from "../static/jelly/l.js";
import { ListIconSolid as ListIconSolidMosaic } from "../static/mosaic/l.js";
import { ListIconDuoSolid as ListIconDuoSolidNotdog, ListIconSolid as ListIconSolidNotdog } from "../static/notdog/l.js";
import { ListIconRegular as ListIconRegularPixel } from "../static/pixel/l.js";
import { ListIconLight as ListIconLightSharp, ListIconRegular as ListIconRegularSharp, ListIconSolid as ListIconSolidSharp, ListIconThin as ListIconThinSharp } from "../static/sharp/l.js";
import { ListIconLight as ListIconLightSharpDuotone, ListIconRegular as ListIconRegularSharpDuotone, ListIconSolid as ListIconSolidSharpDuotone, ListIconThin as ListIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { ListIconDuoRegular as ListIconDuoRegularSlab, ListIconPressDuoRegular as ListIconPressDuoRegularSlab, ListIconPressRegular as ListIconPressRegularSlab, ListIconRegular as ListIconRegularSlab } from "../static/slab/l.js";
import { ListIconLight as ListIconLightThumbprint } from "../static/thumbprint/l.js";
import { ListIconSolid as ListIconSolidVellum } from "../static/vellum/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ListIconRegularChisel,
  },
  "classic": {
    "light": ListIconLightClassic,
    "regular": ListIconRegularClassic,
    "solid": ListIconSolidClassic,
    "thin": ListIconThinClassic,
  },
  "duotone": {
    "default": ListIconDefaultDuotone,
    "light": ListIconLightDuotone,
    "regular": ListIconRegularDuotone,
    "thin": ListIconThinDuotone,
  },
  "etch": {
    "solid": ListIconSolidEtch,
  },
  "graphite": {
    "thin": ListIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ListIconDuoRegularJelly,
    "fill-regular": ListIconFillRegularJelly,
    "regular": ListIconRegularJelly,
  },
  "mosaic": {
    "solid": ListIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ListIconDuoSolidNotdog,
    "solid": ListIconSolidNotdog,
  },
  "pixel": {
    "regular": ListIconRegularPixel,
  },
  "sharp": {
    "light": ListIconLightSharp,
    "regular": ListIconRegularSharp,
    "solid": ListIconSolidSharp,
    "thin": ListIconThinSharp,
  },
  "sharp-duotone": {
    "light": ListIconLightSharpDuotone,
    "regular": ListIconRegularSharpDuotone,
    "solid": ListIconSolidSharpDuotone,
    "thin": ListIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ListIconDuoRegularSlab,
    "press-duo-regular": ListIconPressDuoRegularSlab,
    "press-regular": ListIconPressRegularSlab,
    "regular": ListIconRegularSlab,
  },
  "thumbprint": {
    "light": ListIconLightThumbprint,
  },
  "vellum": {
    "solid": ListIconSolidVellum,
  },
};

export const ListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
