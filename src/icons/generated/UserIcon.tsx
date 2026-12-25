import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserIconRegular as UserIconRegularChisel } from "../static/chisel/u.js";
import { UserIconLight as UserIconLightClassic, UserIconRegular as UserIconRegularClassic, UserIconSolid as UserIconSolidClassic, UserIconThin as UserIconThinClassic } from "../static/classic/u.js";
import { UserIconDefault as UserIconDefaultDuotone, UserIconLight as UserIconLightDuotone, UserIconRegular as UserIconRegularDuotone, UserIconThin as UserIconThinDuotone } from "../static/duotone/u.js";
import { UserIconSolid as UserIconSolidEtch } from "../static/etch/u.js";
import { UserIconThin as UserIconThinGraphite } from "../static/graphite/u.js";
import { UserIconDuoRegular as UserIconDuoRegularJelly, UserIconFillRegular as UserIconFillRegularJelly, UserIconRegular as UserIconRegularJelly } from "../static/jelly/u.js";
import { UserIconSolid as UserIconSolidMosaic } from "../static/mosaic/u.js";
import { UserIconDuoSolid as UserIconDuoSolidNotdog, UserIconSolid as UserIconSolidNotdog } from "../static/notdog/u.js";
import { UserIconRegular as UserIconRegularPixel } from "../static/pixel/u.js";
import { UserIconLight as UserIconLightSharp, UserIconRegular as UserIconRegularSharp, UserIconSolid as UserIconSolidSharp, UserIconThin as UserIconThinSharp } from "../static/sharp/u.js";
import { UserIconLight as UserIconLightSharpDuotone, UserIconRegular as UserIconRegularSharpDuotone, UserIconSolid as UserIconSolidSharpDuotone, UserIconThin as UserIconThinSharpDuotone } from "../static/sharp-duotone/u.js";
import { UserIconDuoRegular as UserIconDuoRegularSlab, UserIconPressDuoRegular as UserIconPressDuoRegularSlab, UserIconPressRegular as UserIconPressRegularSlab, UserIconRegular as UserIconRegularSlab } from "../static/slab/u.js";
import { UserIconLight as UserIconLightThumbprint } from "../static/thumbprint/u.js";
import { UserIconDuoSemibold as UserIconDuoSemiboldUtility, UserIconFillSemibold as UserIconFillSemiboldUtility, UserIconSemibold as UserIconSemiboldUtility } from "../static/utility/u.js";
import { UserIconSolid as UserIconSolidVellum } from "../static/vellum/u.js";
import { UserIconSemibold as UserIconSemiboldWhiteboard } from "../static/whiteboard/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": UserIconRegularChisel,
  },
  "classic": {
    "light": UserIconLightClassic,
    "regular": UserIconRegularClassic,
    "solid": UserIconSolidClassic,
    "thin": UserIconThinClassic,
  },
  "duotone": {
    "default": UserIconDefaultDuotone,
    "light": UserIconLightDuotone,
    "regular": UserIconRegularDuotone,
    "thin": UserIconThinDuotone,
  },
  "etch": {
    "solid": UserIconSolidEtch,
  },
  "graphite": {
    "thin": UserIconThinGraphite,
  },
  "jelly": {
    "duo-regular": UserIconDuoRegularJelly,
    "fill-regular": UserIconFillRegularJelly,
    "regular": UserIconRegularJelly,
  },
  "mosaic": {
    "solid": UserIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": UserIconDuoSolidNotdog,
    "solid": UserIconSolidNotdog,
  },
  "pixel": {
    "regular": UserIconRegularPixel,
  },
  "sharp": {
    "light": UserIconLightSharp,
    "regular": UserIconRegularSharp,
    "solid": UserIconSolidSharp,
    "thin": UserIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserIconLightSharpDuotone,
    "regular": UserIconRegularSharpDuotone,
    "solid": UserIconSolidSharpDuotone,
    "thin": UserIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": UserIconDuoRegularSlab,
    "press-duo-regular": UserIconPressDuoRegularSlab,
    "press-regular": UserIconPressRegularSlab,
    "regular": UserIconRegularSlab,
  },
  "thumbprint": {
    "light": UserIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": UserIconDuoSemiboldUtility,
    "fill-semibold": UserIconFillSemiboldUtility,
    "semibold": UserIconSemiboldUtility,
  },
  "vellum": {
    "solid": UserIconSolidVellum,
  },
  "whiteboard": {
    "semibold": UserIconSemiboldWhiteboard,
  },
};

export const UserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
