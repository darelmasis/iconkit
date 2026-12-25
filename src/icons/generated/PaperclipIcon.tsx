import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PaperclipIconRegular as PaperclipIconRegularChisel } from "../static/chisel/p.js";
import { PaperclipIconLight as PaperclipIconLightClassic, PaperclipIconRegular as PaperclipIconRegularClassic, PaperclipIconSolid as PaperclipIconSolidClassic, PaperclipIconThin as PaperclipIconThinClassic } from "../static/classic/p.js";
import { PaperclipIconLight as PaperclipIconLightDuotone, PaperclipIconRegular as PaperclipIconRegularDuotone, PaperclipIconThin as PaperclipIconThinDuotone } from "../static/duotone/p.js";
import { PaperclipIconSolid as PaperclipIconSolidEtch } from "../static/etch/p.js";
import { PaperclipIconThin as PaperclipIconThinGraphite } from "../static/graphite/p.js";
import { PaperclipIconDuoRegular as PaperclipIconDuoRegularJelly, PaperclipIconFillRegular as PaperclipIconFillRegularJelly, PaperclipIconRegular as PaperclipIconRegularJelly } from "../static/jelly/p.js";
import { PaperclipIconSolid as PaperclipIconSolidMosaic } from "../static/mosaic/p.js";
import { PaperclipIconDuoSolid as PaperclipIconDuoSolidNotdog, PaperclipIconSolid as PaperclipIconSolidNotdog } from "../static/notdog/p.js";
import { PaperclipIconRegular as PaperclipIconRegularPixel } from "../static/pixel/p.js";
import { PaperclipIconLight as PaperclipIconLightSharp, PaperclipIconRegular as PaperclipIconRegularSharp, PaperclipIconSolid as PaperclipIconSolidSharp, PaperclipIconThin as PaperclipIconThinSharp } from "../static/sharp/p.js";
import { PaperclipIconLight as PaperclipIconLightSharpDuotone, PaperclipIconRegular as PaperclipIconRegularSharpDuotone, PaperclipIconThin as PaperclipIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PaperclipIconDuoRegular as PaperclipIconDuoRegularSlab, PaperclipIconPressDuoRegular as PaperclipIconPressDuoRegularSlab, PaperclipIconPressRegular as PaperclipIconPressRegularSlab, PaperclipIconRegular as PaperclipIconRegularSlab } from "../static/slab/p.js";
import { PaperclipIconLight as PaperclipIconLightThumbprint } from "../static/thumbprint/p.js";
import { PaperclipIconDuoSemibold as PaperclipIconDuoSemiboldUtility, PaperclipIconFillSemibold as PaperclipIconFillSemiboldUtility, PaperclipIconSemibold as PaperclipIconSemiboldUtility } from "../static/utility/p.js";
import { PaperclipIconSolid as PaperclipIconSolidVellum } from "../static/vellum/p.js";
import { PaperclipIconSemibold as PaperclipIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": PaperclipIconRegularChisel,
  },
  "classic": {
    "light": PaperclipIconLightClassic,
    "regular": PaperclipIconRegularClassic,
    "solid": PaperclipIconSolidClassic,
    "thin": PaperclipIconThinClassic,
  },
  "duotone": {
    "light": PaperclipIconLightDuotone,
    "regular": PaperclipIconRegularDuotone,
    "thin": PaperclipIconThinDuotone,
  },
  "etch": {
    "solid": PaperclipIconSolidEtch,
  },
  "graphite": {
    "thin": PaperclipIconThinGraphite,
  },
  "jelly": {
    "duo-regular": PaperclipIconDuoRegularJelly,
    "fill-regular": PaperclipIconFillRegularJelly,
    "regular": PaperclipIconRegularJelly,
  },
  "mosaic": {
    "solid": PaperclipIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": PaperclipIconDuoSolidNotdog,
    "solid": PaperclipIconSolidNotdog,
  },
  "pixel": {
    "regular": PaperclipIconRegularPixel,
  },
  "sharp": {
    "light": PaperclipIconLightSharp,
    "regular": PaperclipIconRegularSharp,
    "solid": PaperclipIconSolidSharp,
    "thin": PaperclipIconThinSharp,
  },
  "sharp-duotone": {
    "light": PaperclipIconLightSharpDuotone,
    "regular": PaperclipIconRegularSharpDuotone,
    "thin": PaperclipIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": PaperclipIconDuoRegularSlab,
    "press-duo-regular": PaperclipIconPressDuoRegularSlab,
    "press-regular": PaperclipIconPressRegularSlab,
    "regular": PaperclipIconRegularSlab,
  },
  "thumbprint": {
    "light": PaperclipIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": PaperclipIconDuoSemiboldUtility,
    "fill-semibold": PaperclipIconFillSemiboldUtility,
    "semibold": PaperclipIconSemiboldUtility,
  },
  "vellum": {
    "solid": PaperclipIconSolidVellum,
  },
  "whiteboard": {
    "semibold": PaperclipIconSemiboldWhiteboard,
  },
};

export const PaperclipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
