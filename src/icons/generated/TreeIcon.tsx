import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TreeIconRegular as TreeIconRegularChisel } from "../static/chisel/t.js";
import { TreeIconLight as TreeIconLightClassic, TreeIconRegular as TreeIconRegularClassic, TreeIconSolid as TreeIconSolidClassic, TreeIconThin as TreeIconThinClassic } from "../static/classic/t.js";
import { TreeIconDefault as TreeIconDefaultDuotone, TreeIconLight as TreeIconLightDuotone, TreeIconRegular as TreeIconRegularDuotone, TreeIconThin as TreeIconThinDuotone } from "../static/duotone/t.js";
import { TreeIconSolid as TreeIconSolidEtch } from "../static/etch/t.js";
import { TreeIconThin as TreeIconThinGraphite } from "../static/graphite/t.js";
import { TreeIconDuoRegular as TreeIconDuoRegularJelly, TreeIconFillRegular as TreeIconFillRegularJelly, TreeIconRegular as TreeIconRegularJelly } from "../static/jelly/t.js";
import { TreeIconSolid as TreeIconSolidMosaic } from "../static/mosaic/t.js";
import { TreeIconDuoSolid as TreeIconDuoSolidNotdog, TreeIconSolid as TreeIconSolidNotdog } from "../static/notdog/t.js";
import { TreeIconRegular as TreeIconRegularPixel } from "../static/pixel/t.js";
import { TreeIconLight as TreeIconLightSharp, TreeIconRegular as TreeIconRegularSharp, TreeIconSolid as TreeIconSolidSharp, TreeIconThin as TreeIconThinSharp } from "../static/sharp/t.js";
import { TreeIconLight as TreeIconLightSharpDuotone, TreeIconRegular as TreeIconRegularSharpDuotone, TreeIconSolid as TreeIconSolidSharpDuotone, TreeIconThin as TreeIconThinSharpDuotone } from "../static/sharp-duotone/t.js";
import { TreeIconDuoRegular as TreeIconDuoRegularSlab, TreeIconPressDuoRegular as TreeIconPressDuoRegularSlab, TreeIconPressRegular as TreeIconPressRegularSlab, TreeIconRegular as TreeIconRegularSlab } from "../static/slab/t.js";
import { TreeIconLight as TreeIconLightThumbprint } from "../static/thumbprint/t.js";
import { TreeIconDuoSemibold as TreeIconDuoSemiboldUtility, TreeIconFillSemibold as TreeIconFillSemiboldUtility, TreeIconSemibold as TreeIconSemiboldUtility } from "../static/utility/t.js";
import { TreeIconSolid as TreeIconSolidVellum } from "../static/vellum/t.js";
import { TreeIconSemibold as TreeIconSemiboldWhiteboard } from "../static/whiteboard/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": TreeIconRegularChisel,
  },
  "classic": {
    "light": TreeIconLightClassic,
    "regular": TreeIconRegularClassic,
    "solid": TreeIconSolidClassic,
    "thin": TreeIconThinClassic,
  },
  "duotone": {
    "default": TreeIconDefaultDuotone,
    "light": TreeIconLightDuotone,
    "regular": TreeIconRegularDuotone,
    "thin": TreeIconThinDuotone,
  },
  "etch": {
    "solid": TreeIconSolidEtch,
  },
  "graphite": {
    "thin": TreeIconThinGraphite,
  },
  "jelly": {
    "duo-regular": TreeIconDuoRegularJelly,
    "fill-regular": TreeIconFillRegularJelly,
    "regular": TreeIconRegularJelly,
  },
  "mosaic": {
    "solid": TreeIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": TreeIconDuoSolidNotdog,
    "solid": TreeIconSolidNotdog,
  },
  "pixel": {
    "regular": TreeIconRegularPixel,
  },
  "sharp": {
    "light": TreeIconLightSharp,
    "regular": TreeIconRegularSharp,
    "solid": TreeIconSolidSharp,
    "thin": TreeIconThinSharp,
  },
  "sharp-duotone": {
    "light": TreeIconLightSharpDuotone,
    "regular": TreeIconRegularSharpDuotone,
    "solid": TreeIconSolidSharpDuotone,
    "thin": TreeIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": TreeIconDuoRegularSlab,
    "press-duo-regular": TreeIconPressDuoRegularSlab,
    "press-regular": TreeIconPressRegularSlab,
    "regular": TreeIconRegularSlab,
  },
  "thumbprint": {
    "light": TreeIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": TreeIconDuoSemiboldUtility,
    "fill-semibold": TreeIconFillSemiboldUtility,
    "semibold": TreeIconSemiboldUtility,
  },
  "vellum": {
    "solid": TreeIconSolidVellum,
  },
  "whiteboard": {
    "semibold": TreeIconSemiboldWhiteboard,
  },
};

export const TreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
