import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NewspaperIconRegular as NewspaperIconRegularChisel } from "../static/chisel/n.js";
import { NewspaperIconLight as NewspaperIconLightClassic, NewspaperIconRegular as NewspaperIconRegularClassic, NewspaperIconSolid as NewspaperIconSolidClassic, NewspaperIconThin as NewspaperIconThinClassic } from "../static/classic/n.js";
import { NewspaperIconDefault as NewspaperIconDefaultDuotone, NewspaperIconLight as NewspaperIconLightDuotone, NewspaperIconRegular as NewspaperIconRegularDuotone, NewspaperIconThin as NewspaperIconThinDuotone } from "../static/duotone/n.js";
import { NewspaperIconSolid as NewspaperIconSolidEtch } from "../static/etch/n.js";
import { NewspaperIconThin as NewspaperIconThinGraphite } from "../static/graphite/n.js";
import { NewspaperIconDuoRegular as NewspaperIconDuoRegularJelly, NewspaperIconFillRegular as NewspaperIconFillRegularJelly, NewspaperIconRegular as NewspaperIconRegularJelly } from "../static/jelly/n.js";
import { NewspaperIconSolid as NewspaperIconSolidMosaic } from "../static/mosaic/n.js";
import { NewspaperIconDuoSolid as NewspaperIconDuoSolidNotdog, NewspaperIconSolid as NewspaperIconSolidNotdog } from "../static/notdog/n.js";
import { NewspaperIconRegular as NewspaperIconRegularPixel } from "../static/pixel/n.js";
import { NewspaperIconLight as NewspaperIconLightSharp, NewspaperIconRegular as NewspaperIconRegularSharp, NewspaperIconSolid as NewspaperIconSolidSharp, NewspaperIconThin as NewspaperIconThinSharp } from "../static/sharp/n.js";
import { NewspaperIconLight as NewspaperIconLightSharpDuotone, NewspaperIconRegular as NewspaperIconRegularSharpDuotone, NewspaperIconSolid as NewspaperIconSolidSharpDuotone, NewspaperIconThin as NewspaperIconThinSharpDuotone } from "../static/sharp-duotone/n.js";
import { NewspaperIconDuoRegular as NewspaperIconDuoRegularSlab, NewspaperIconPressDuoRegular as NewspaperIconPressDuoRegularSlab, NewspaperIconPressRegular as NewspaperIconPressRegularSlab, NewspaperIconRegular as NewspaperIconRegularSlab } from "../static/slab/n.js";
import { NewspaperIconLight as NewspaperIconLightThumbprint } from "../static/thumbprint/n.js";
import { NewspaperIconDuoSemibold as NewspaperIconDuoSemiboldUtility, NewspaperIconFillSemibold as NewspaperIconFillSemiboldUtility, NewspaperIconSemibold as NewspaperIconSemiboldUtility } from "../static/utility/n.js";
import { NewspaperIconSolid as NewspaperIconSolidVellum } from "../static/vellum/n.js";
import { NewspaperIconSemibold as NewspaperIconSemiboldWhiteboard } from "../static/whiteboard/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": NewspaperIconRegularChisel,
  },
  "classic": {
    "light": NewspaperIconLightClassic,
    "regular": NewspaperIconRegularClassic,
    "solid": NewspaperIconSolidClassic,
    "thin": NewspaperIconThinClassic,
  },
  "duotone": {
    "default": NewspaperIconDefaultDuotone,
    "light": NewspaperIconLightDuotone,
    "regular": NewspaperIconRegularDuotone,
    "thin": NewspaperIconThinDuotone,
  },
  "etch": {
    "solid": NewspaperIconSolidEtch,
  },
  "graphite": {
    "thin": NewspaperIconThinGraphite,
  },
  "jelly": {
    "duo-regular": NewspaperIconDuoRegularJelly,
    "fill-regular": NewspaperIconFillRegularJelly,
    "regular": NewspaperIconRegularJelly,
  },
  "mosaic": {
    "solid": NewspaperIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": NewspaperIconDuoSolidNotdog,
    "solid": NewspaperIconSolidNotdog,
  },
  "pixel": {
    "regular": NewspaperIconRegularPixel,
  },
  "sharp": {
    "light": NewspaperIconLightSharp,
    "regular": NewspaperIconRegularSharp,
    "solid": NewspaperIconSolidSharp,
    "thin": NewspaperIconThinSharp,
  },
  "sharp-duotone": {
    "light": NewspaperIconLightSharpDuotone,
    "regular": NewspaperIconRegularSharpDuotone,
    "solid": NewspaperIconSolidSharpDuotone,
    "thin": NewspaperIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": NewspaperIconDuoRegularSlab,
    "press-duo-regular": NewspaperIconPressDuoRegularSlab,
    "press-regular": NewspaperIconPressRegularSlab,
    "regular": NewspaperIconRegularSlab,
  },
  "thumbprint": {
    "light": NewspaperIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": NewspaperIconDuoSemiboldUtility,
    "fill-semibold": NewspaperIconFillSemiboldUtility,
    "semibold": NewspaperIconSemiboldUtility,
  },
  "vellum": {
    "solid": NewspaperIconSolidVellum,
  },
  "whiteboard": {
    "semibold": NewspaperIconSemiboldWhiteboard,
  },
};

export const NewspaperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
