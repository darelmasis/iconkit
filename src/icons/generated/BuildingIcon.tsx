import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuildingIconRegular as BuildingIconRegularChisel } from "../static/chisel/b.js";
import { BuildingIconLight as BuildingIconLightClassic, BuildingIconRegular as BuildingIconRegularClassic, BuildingIconSolid as BuildingIconSolidClassic, BuildingIconThin as BuildingIconThinClassic } from "../static/classic/b.js";
import { BuildingIconDefault as BuildingIconDefaultDuotone, BuildingIconLight as BuildingIconLightDuotone, BuildingIconRegular as BuildingIconRegularDuotone, BuildingIconThin as BuildingIconThinDuotone } from "../static/duotone/b.js";
import { BuildingIconSolid as BuildingIconSolidEtch } from "../static/etch/b.js";
import { BuildingIconThin as BuildingIconThinGraphite } from "../static/graphite/b.js";
import { BuildingIconDuoRegular as BuildingIconDuoRegularJelly, BuildingIconFillRegular as BuildingIconFillRegularJelly, BuildingIconRegular as BuildingIconRegularJelly } from "../static/jelly/b.js";
import { BuildingIconSolid as BuildingIconSolidMosaic } from "../static/mosaic/b.js";
import { BuildingIconDuoSolid as BuildingIconDuoSolidNotdog, BuildingIconSolid as BuildingIconSolidNotdog } from "../static/notdog/b.js";
import { BuildingIconRegular as BuildingIconRegularPixel } from "../static/pixel/b.js";
import { BuildingIconLight as BuildingIconLightSharp, BuildingIconRegular as BuildingIconRegularSharp, BuildingIconSolid as BuildingIconSolidSharp, BuildingIconThin as BuildingIconThinSharp } from "../static/sharp/b.js";
import { BuildingIconLight as BuildingIconLightSharpDuotone, BuildingIconRegular as BuildingIconRegularSharpDuotone, BuildingIconSolid as BuildingIconSolidSharpDuotone, BuildingIconThin as BuildingIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BuildingIconDuoRegular as BuildingIconDuoRegularSlab, BuildingIconPressDuoRegular as BuildingIconPressDuoRegularSlab, BuildingIconPressRegular as BuildingIconPressRegularSlab, BuildingIconRegular as BuildingIconRegularSlab } from "../static/slab/b.js";
import { BuildingIconLight as BuildingIconLightThumbprint } from "../static/thumbprint/b.js";
import { BuildingIconDuoSemibold as BuildingIconDuoSemiboldUtility, BuildingIconFillSemibold as BuildingIconFillSemiboldUtility, BuildingIconSemibold as BuildingIconSemiboldUtility } from "../static/utility/b.js";
import { BuildingIconSolid as BuildingIconSolidVellum } from "../static/vellum/b.js";
import { BuildingIconSemibold as BuildingIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BuildingIconRegularChisel,
  },
  "classic": {
    "light": BuildingIconLightClassic,
    "regular": BuildingIconRegularClassic,
    "solid": BuildingIconSolidClassic,
    "thin": BuildingIconThinClassic,
  },
  "duotone": {
    "default": BuildingIconDefaultDuotone,
    "light": BuildingIconLightDuotone,
    "regular": BuildingIconRegularDuotone,
    "thin": BuildingIconThinDuotone,
  },
  "etch": {
    "solid": BuildingIconSolidEtch,
  },
  "graphite": {
    "thin": BuildingIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BuildingIconDuoRegularJelly,
    "fill-regular": BuildingIconFillRegularJelly,
    "regular": BuildingIconRegularJelly,
  },
  "mosaic": {
    "solid": BuildingIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BuildingIconDuoSolidNotdog,
    "solid": BuildingIconSolidNotdog,
  },
  "pixel": {
    "regular": BuildingIconRegularPixel,
  },
  "sharp": {
    "light": BuildingIconLightSharp,
    "regular": BuildingIconRegularSharp,
    "solid": BuildingIconSolidSharp,
    "thin": BuildingIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuildingIconLightSharpDuotone,
    "regular": BuildingIconRegularSharpDuotone,
    "solid": BuildingIconSolidSharpDuotone,
    "thin": BuildingIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BuildingIconDuoRegularSlab,
    "press-duo-regular": BuildingIconPressDuoRegularSlab,
    "press-regular": BuildingIconPressRegularSlab,
    "regular": BuildingIconRegularSlab,
  },
  "thumbprint": {
    "light": BuildingIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BuildingIconDuoSemiboldUtility,
    "fill-semibold": BuildingIconFillSemiboldUtility,
    "semibold": BuildingIconSemiboldUtility,
  },
  "vellum": {
    "solid": BuildingIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BuildingIconSemiboldWhiteboard,
  },
};

export const BuildingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
