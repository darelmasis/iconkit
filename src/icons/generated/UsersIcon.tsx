import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UsersIconRegular as UsersIconRegularChisel } from "../static/chisel/u.js";
import { UsersIconLight as UsersIconLightClassic, UsersIconRegular as UsersIconRegularClassic, UsersIconSolid as UsersIconSolidClassic, UsersIconThin as UsersIconThinClassic } from "../static/classic/u.js";
import { UsersIconDefault as UsersIconDefaultDuotone, UsersIconLight as UsersIconLightDuotone, UsersIconRegular as UsersIconRegularDuotone, UsersIconThin as UsersIconThinDuotone } from "../static/duotone/u.js";
import { UsersIconSolid as UsersIconSolidEtch } from "../static/etch/u.js";
import { UsersIconThin as UsersIconThinGraphite } from "../static/graphite/u.js";
import { UsersIconDuoRegular as UsersIconDuoRegularJelly, UsersIconFillRegular as UsersIconFillRegularJelly, UsersIconRegular as UsersIconRegularJelly } from "../static/jelly/u.js";
import { UsersIconSolid as UsersIconSolidMosaic } from "../static/mosaic/u.js";
import { UsersIconDuoSolid as UsersIconDuoSolidNotdog, UsersIconSolid as UsersIconSolidNotdog } from "../static/notdog/u.js";
import { UsersIconRegular as UsersIconRegularPixel } from "../static/pixel/u.js";
import { UsersIconLight as UsersIconLightSharp, UsersIconRegular as UsersIconRegularSharp, UsersIconSolid as UsersIconSolidSharp, UsersIconThin as UsersIconThinSharp } from "../static/sharp/u.js";
import { UsersIconLight as UsersIconLightSharpDuotone, UsersIconRegular as UsersIconRegularSharpDuotone, UsersIconSolid as UsersIconSolidSharpDuotone, UsersIconThin as UsersIconThinSharpDuotone } from "../static/sharp-duotone/u.js";
import { UsersIconDuoRegular as UsersIconDuoRegularSlab, UsersIconPressDuoRegular as UsersIconPressDuoRegularSlab, UsersIconPressRegular as UsersIconPressRegularSlab, UsersIconRegular as UsersIconRegularSlab } from "../static/slab/u.js";
import { UsersIconLight as UsersIconLightThumbprint } from "../static/thumbprint/u.js";
import { UsersIconDuoSemibold as UsersIconDuoSemiboldUtility, UsersIconFillSemibold as UsersIconFillSemiboldUtility, UsersIconSemibold as UsersIconSemiboldUtility } from "../static/utility/u.js";
import { UsersIconSolid as UsersIconSolidVellum } from "../static/vellum/u.js";
import { UsersIconSemibold as UsersIconSemiboldWhiteboard } from "../static/whiteboard/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": UsersIconRegularChisel,
  },
  "classic": {
    "light": UsersIconLightClassic,
    "regular": UsersIconRegularClassic,
    "solid": UsersIconSolidClassic,
    "thin": UsersIconThinClassic,
  },
  "duotone": {
    "default": UsersIconDefaultDuotone,
    "light": UsersIconLightDuotone,
    "regular": UsersIconRegularDuotone,
    "thin": UsersIconThinDuotone,
  },
  "etch": {
    "solid": UsersIconSolidEtch,
  },
  "graphite": {
    "thin": UsersIconThinGraphite,
  },
  "jelly": {
    "duo-regular": UsersIconDuoRegularJelly,
    "fill-regular": UsersIconFillRegularJelly,
    "regular": UsersIconRegularJelly,
  },
  "mosaic": {
    "solid": UsersIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": UsersIconDuoSolidNotdog,
    "solid": UsersIconSolidNotdog,
  },
  "pixel": {
    "regular": UsersIconRegularPixel,
  },
  "sharp": {
    "light": UsersIconLightSharp,
    "regular": UsersIconRegularSharp,
    "solid": UsersIconSolidSharp,
    "thin": UsersIconThinSharp,
  },
  "sharp-duotone": {
    "light": UsersIconLightSharpDuotone,
    "regular": UsersIconRegularSharpDuotone,
    "solid": UsersIconSolidSharpDuotone,
    "thin": UsersIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": UsersIconDuoRegularSlab,
    "press-duo-regular": UsersIconPressDuoRegularSlab,
    "press-regular": UsersIconPressRegularSlab,
    "regular": UsersIconRegularSlab,
  },
  "thumbprint": {
    "light": UsersIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": UsersIconDuoSemiboldUtility,
    "fill-semibold": UsersIconFillSemiboldUtility,
    "semibold": UsersIconSemiboldUtility,
  },
  "vellum": {
    "solid": UsersIconSolidVellum,
  },
  "whiteboard": {
    "semibold": UsersIconSemiboldWhiteboard,
  },
};

export const UsersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
