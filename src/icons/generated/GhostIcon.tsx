import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GhostIconLight as GhostIconLightClassic, GhostIconRegular as GhostIconRegularClassic, GhostIconSolid as GhostIconSolidClassic, GhostIconThin as GhostIconThinClassic } from "../static/classic/g.js";
import { GhostIconDefault as GhostIconDefaultDuotone, GhostIconLight as GhostIconLightDuotone, GhostIconRegular as GhostIconRegularDuotone, GhostIconThin as GhostIconThinDuotone } from "../static/duotone/g.js";
import { GhostIconRegular as GhostIconRegularPixel } from "../static/pixel/g.js";
import { GhostIconLight as GhostIconLightSharp, GhostIconRegular as GhostIconRegularSharp, GhostIconSolid as GhostIconSolidSharp, GhostIconThin as GhostIconThinSharp } from "../static/sharp/g.js";
import { GhostIconLight as GhostIconLightSharpDuotone, GhostIconRegular as GhostIconRegularSharpDuotone, GhostIconSolid as GhostIconSolidSharpDuotone, GhostIconThin as GhostIconThinSharpDuotone } from "../static/sharp-duotone/g.js";
import { GhostIconDuoSemibold as GhostIconDuoSemiboldUtility, GhostIconFillSemibold as GhostIconFillSemiboldUtility, GhostIconSemibold as GhostIconSemiboldUtility } from "../static/utility/g.js";
import { GhostIconSolid as GhostIconSolidVellum } from "../static/vellum/g.js";
import { GhostIconSemibold as GhostIconSemiboldWhiteboard } from "../static/whiteboard/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GhostIconLightClassic,
    "regular": GhostIconRegularClassic,
    "solid": GhostIconSolidClassic,
    "thin": GhostIconThinClassic,
  },
  "duotone": {
    "default": GhostIconDefaultDuotone,
    "light": GhostIconLightDuotone,
    "regular": GhostIconRegularDuotone,
    "thin": GhostIconThinDuotone,
  },
  "pixel": {
    "regular": GhostIconRegularPixel,
  },
  "sharp": {
    "light": GhostIconLightSharp,
    "regular": GhostIconRegularSharp,
    "solid": GhostIconSolidSharp,
    "thin": GhostIconThinSharp,
  },
  "sharp-duotone": {
    "light": GhostIconLightSharpDuotone,
    "regular": GhostIconRegularSharpDuotone,
    "solid": GhostIconSolidSharpDuotone,
    "thin": GhostIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": GhostIconDuoSemiboldUtility,
    "fill-semibold": GhostIconFillSemiboldUtility,
    "semibold": GhostIconSemiboldUtility,
  },
  "vellum": {
    "solid": GhostIconSolidVellum,
  },
  "whiteboard": {
    "semibold": GhostIconSemiboldWhiteboard,
  },
};

export const GhostIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
