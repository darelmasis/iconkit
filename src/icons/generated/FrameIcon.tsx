import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FrameIconLight as FrameIconLightClassic, FrameIconRegular as FrameIconRegularClassic, FrameIconSolid as FrameIconSolidClassic, FrameIconThin as FrameIconThinClassic } from "../static/classic/f.js";
import { FrameIconDefault as FrameIconDefaultDuotone, FrameIconLight as FrameIconLightDuotone, FrameIconRegular as FrameIconRegularDuotone, FrameIconThin as FrameIconThinDuotone } from "../static/duotone/f.js";
import { FrameIconThin as FrameIconThinGraphite } from "../static/graphite/f.js";
import { FrameIconLight as FrameIconLightSharp, FrameIconRegular as FrameIconRegularSharp, FrameIconSolid as FrameIconSolidSharp, FrameIconThin as FrameIconThinSharp } from "../static/sharp/f.js";
import { FrameIconLight as FrameIconLightSharpDuotone, FrameIconRegular as FrameIconRegularSharpDuotone, FrameIconSolid as FrameIconSolidSharpDuotone, FrameIconThin as FrameIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FrameIconLight as FrameIconLightThumbprint } from "../static/thumbprint/f.js";
import { FrameIconDuoSemibold as FrameIconDuoSemiboldUtility, FrameIconFillSemibold as FrameIconFillSemiboldUtility, FrameIconSemibold as FrameIconSemiboldUtility } from "../static/utility/f.js";
import { FrameIconSemibold as FrameIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FrameIconLightClassic,
    "regular": FrameIconRegularClassic,
    "solid": FrameIconSolidClassic,
    "thin": FrameIconThinClassic,
  },
  "duotone": {
    "default": FrameIconDefaultDuotone,
    "light": FrameIconLightDuotone,
    "regular": FrameIconRegularDuotone,
    "thin": FrameIconThinDuotone,
  },
  "graphite": {
    "thin": FrameIconThinGraphite,
  },
  "sharp": {
    "light": FrameIconLightSharp,
    "regular": FrameIconRegularSharp,
    "solid": FrameIconSolidSharp,
    "thin": FrameIconThinSharp,
  },
  "sharp-duotone": {
    "light": FrameIconLightSharpDuotone,
    "regular": FrameIconRegularSharpDuotone,
    "solid": FrameIconSolidSharpDuotone,
    "thin": FrameIconThinSharpDuotone,
  },
  "thumbprint": {
    "light": FrameIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": FrameIconDuoSemiboldUtility,
    "fill-semibold": FrameIconFillSemiboldUtility,
    "semibold": FrameIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": FrameIconSemiboldWhiteboard,
  },
};

export const FrameIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
