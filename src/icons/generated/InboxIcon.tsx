import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { InboxIconRegular as InboxIconRegularChisel } from "../static/chisel/i.js";
import { InboxIconLight as InboxIconLightClassic, InboxIconRegular as InboxIconRegularClassic, InboxIconSolid as InboxIconSolidClassic, InboxIconThin as InboxIconThinClassic } from "../static/classic/i.js";
import { InboxIconDefault as InboxIconDefaultDuotone, InboxIconLight as InboxIconLightDuotone, InboxIconRegular as InboxIconRegularDuotone, InboxIconThin as InboxIconThinDuotone } from "../static/duotone/i.js";
import { InboxIconSolid as InboxIconSolidEtch } from "../static/etch/i.js";
import { InboxIconThin as InboxIconThinGraphite } from "../static/graphite/i.js";
import { InboxIconDuoRegular as InboxIconDuoRegularJelly, InboxIconFillRegular as InboxIconFillRegularJelly, InboxIconRegular as InboxIconRegularJelly } from "../static/jelly/i.js";
import { InboxIconSolid as InboxIconSolidMosaic } from "../static/mosaic/i.js";
import { InboxIconDuoSolid as InboxIconDuoSolidNotdog, InboxIconSolid as InboxIconSolidNotdog } from "../static/notdog/i.js";
import { InboxIconRegular as InboxIconRegularPixel } from "../static/pixel/i.js";
import { InboxIconLight as InboxIconLightSharp, InboxIconRegular as InboxIconRegularSharp, InboxIconSolid as InboxIconSolidSharp, InboxIconThin as InboxIconThinSharp } from "../static/sharp/i.js";
import { InboxIconLight as InboxIconLightSharpDuotone, InboxIconRegular as InboxIconRegularSharpDuotone, InboxIconSolid as InboxIconSolidSharpDuotone, InboxIconThin as InboxIconThinSharpDuotone } from "../static/sharp-duotone/i.js";
import { InboxIconDuoRegular as InboxIconDuoRegularSlab, InboxIconPressDuoRegular as InboxIconPressDuoRegularSlab, InboxIconPressRegular as InboxIconPressRegularSlab, InboxIconRegular as InboxIconRegularSlab } from "../static/slab/i.js";
import { InboxIconLight as InboxIconLightThumbprint } from "../static/thumbprint/i.js";
import { InboxIconDuoSemibold as InboxIconDuoSemiboldUtility, InboxIconFillSemibold as InboxIconFillSemiboldUtility, InboxIconSemibold as InboxIconSemiboldUtility } from "../static/utility/i.js";
import { InboxIconSolid as InboxIconSolidVellum } from "../static/vellum/i.js";
import { InboxIconSemibold as InboxIconSemiboldWhiteboard } from "../static/whiteboard/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": InboxIconRegularChisel,
  },
  "classic": {
    "light": InboxIconLightClassic,
    "regular": InboxIconRegularClassic,
    "solid": InboxIconSolidClassic,
    "thin": InboxIconThinClassic,
  },
  "duotone": {
    "default": InboxIconDefaultDuotone,
    "light": InboxIconLightDuotone,
    "regular": InboxIconRegularDuotone,
    "thin": InboxIconThinDuotone,
  },
  "etch": {
    "solid": InboxIconSolidEtch,
  },
  "graphite": {
    "thin": InboxIconThinGraphite,
  },
  "jelly": {
    "duo-regular": InboxIconDuoRegularJelly,
    "fill-regular": InboxIconFillRegularJelly,
    "regular": InboxIconRegularJelly,
  },
  "mosaic": {
    "solid": InboxIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": InboxIconDuoSolidNotdog,
    "solid": InboxIconSolidNotdog,
  },
  "pixel": {
    "regular": InboxIconRegularPixel,
  },
  "sharp": {
    "light": InboxIconLightSharp,
    "regular": InboxIconRegularSharp,
    "solid": InboxIconSolidSharp,
    "thin": InboxIconThinSharp,
  },
  "sharp-duotone": {
    "light": InboxIconLightSharpDuotone,
    "regular": InboxIconRegularSharpDuotone,
    "solid": InboxIconSolidSharpDuotone,
    "thin": InboxIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": InboxIconDuoRegularSlab,
    "press-duo-regular": InboxIconPressDuoRegularSlab,
    "press-regular": InboxIconPressRegularSlab,
    "regular": InboxIconRegularSlab,
  },
  "thumbprint": {
    "light": InboxIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": InboxIconDuoSemiboldUtility,
    "fill-semibold": InboxIconFillSemiboldUtility,
    "semibold": InboxIconSemiboldUtility,
  },
  "vellum": {
    "solid": InboxIconSolidVellum,
  },
  "whiteboard": {
    "semibold": InboxIconSemiboldWhiteboard,
  },
};

export const InboxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
