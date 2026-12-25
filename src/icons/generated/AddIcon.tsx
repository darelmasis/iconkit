import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AddIconRegular as AddIconRegularChisel } from "../static/chisel/a.js";
import { AddIconLight as AddIconLightClassic, AddIconRegular as AddIconRegularClassic, AddIconSolid as AddIconSolidClassic, AddIconThin as AddIconThinClassic } from "../static/classic/a.js";
import { AddIconLight as AddIconLightDuotone, AddIconRegular as AddIconRegularDuotone, AddIconThin as AddIconThinDuotone } from "../static/duotone/a.js";
import { AddIconSolid as AddIconSolidEtch } from "../static/etch/a.js";
import { AddIconThin as AddIconThinGraphite } from "../static/graphite/a.js";
import { AddIconDuoRegular as AddIconDuoRegularJelly, AddIconFillRegular as AddIconFillRegularJelly, AddIconRegular as AddIconRegularJelly } from "../static/jelly/a.js";
import { AddIconSolid as AddIconSolidMosaic } from "../static/mosaic/a.js";
import { AddIconDuoSolid as AddIconDuoSolidNotdog, AddIconSolid as AddIconSolidNotdog } from "../static/notdog/a.js";
import { AddIconRegular as AddIconRegularPixel } from "../static/pixel/a.js";
import { AddIconLight as AddIconLightSharp, AddIconRegular as AddIconRegularSharp, AddIconSolid as AddIconSolidSharp, AddIconThin as AddIconThinSharp } from "../static/sharp/a.js";
import { AddIconLight as AddIconLightSharpDuotone, AddIconRegular as AddIconRegularSharpDuotone, AddIconThin as AddIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AddIconDuoRegular as AddIconDuoRegularSlab, AddIconPressDuoRegular as AddIconPressDuoRegularSlab, AddIconPressRegular as AddIconPressRegularSlab, AddIconRegular as AddIconRegularSlab } from "../static/slab/a.js";
import { AddIconLight as AddIconLightThumbprint } from "../static/thumbprint/a.js";
import { AddIconDuoSemibold as AddIconDuoSemiboldUtility, AddIconFillSemibold as AddIconFillSemiboldUtility, AddIconSemibold as AddIconSemiboldUtility } from "../static/utility/a.js";
import { AddIconSolid as AddIconSolidVellum } from "../static/vellum/a.js";
import { AddIconSemibold as AddIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": AddIconRegularChisel,
  },
  "classic": {
    "light": AddIconLightClassic,
    "regular": AddIconRegularClassic,
    "solid": AddIconSolidClassic,
    "thin": AddIconThinClassic,
  },
  "duotone": {
    "light": AddIconLightDuotone,
    "regular": AddIconRegularDuotone,
    "thin": AddIconThinDuotone,
  },
  "etch": {
    "solid": AddIconSolidEtch,
  },
  "graphite": {
    "thin": AddIconThinGraphite,
  },
  "jelly": {
    "duo-regular": AddIconDuoRegularJelly,
    "fill-regular": AddIconFillRegularJelly,
    "regular": AddIconRegularJelly,
  },
  "mosaic": {
    "solid": AddIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": AddIconDuoSolidNotdog,
    "solid": AddIconSolidNotdog,
  },
  "pixel": {
    "regular": AddIconRegularPixel,
  },
  "sharp": {
    "light": AddIconLightSharp,
    "regular": AddIconRegularSharp,
    "solid": AddIconSolidSharp,
    "thin": AddIconThinSharp,
  },
  "sharp-duotone": {
    "light": AddIconLightSharpDuotone,
    "regular": AddIconRegularSharpDuotone,
    "thin": AddIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": AddIconDuoRegularSlab,
    "press-duo-regular": AddIconPressDuoRegularSlab,
    "press-regular": AddIconPressRegularSlab,
    "regular": AddIconRegularSlab,
  },
  "thumbprint": {
    "light": AddIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": AddIconDuoSemiboldUtility,
    "fill-semibold": AddIconFillSemiboldUtility,
    "semibold": AddIconSemiboldUtility,
  },
  "vellum": {
    "solid": AddIconSolidVellum,
  },
  "whiteboard": {
    "semibold": AddIconSemiboldWhiteboard,
  },
};

export const AddIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
