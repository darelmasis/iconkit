import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Battery4IconLight as Battery4IconLightClassic, Battery4IconRegular as Battery4IconRegularClassic, Battery4IconSolid as Battery4IconSolidClassic, Battery4IconThin as Battery4IconThinClassic } from "../static/classic/b.js";
import { Battery4IconDefault as Battery4IconDefaultDuotone, Battery4IconLight as Battery4IconLightDuotone, Battery4IconRegular as Battery4IconRegularDuotone, Battery4IconThin as Battery4IconThinDuotone } from "../static/duotone/b.js";
import { Battery4IconDuoRegular as Battery4IconDuoRegularJelly, Battery4IconFillRegular as Battery4IconFillRegularJelly, Battery4IconRegular as Battery4IconRegularJelly } from "../static/jelly/b.js";
import { Battery4IconSolid as Battery4IconSolidMosaic } from "../static/mosaic/b.js";
import { Battery4IconLight as Battery4IconLightSharp, Battery4IconRegular as Battery4IconRegularSharp, Battery4IconSolid as Battery4IconSolidSharp, Battery4IconThin as Battery4IconThinSharp } from "../static/sharp/b.js";
import { Battery4IconLight as Battery4IconLightSharpDuotone, Battery4IconRegular as Battery4IconRegularSharpDuotone, Battery4IconSolid as Battery4IconSolidSharpDuotone, Battery4IconThin as Battery4IconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { Battery4IconDuoSemibold as Battery4IconDuoSemiboldUtility, Battery4IconFillSemibold as Battery4IconFillSemiboldUtility, Battery4IconSemibold as Battery4IconSemiboldUtility } from "../static/utility/b.js";
import { Battery4IconSemibold as Battery4IconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Battery4IconLightClassic,
    "regular": Battery4IconRegularClassic,
    "solid": Battery4IconSolidClassic,
    "thin": Battery4IconThinClassic,
  },
  "duotone": {
    "default": Battery4IconDefaultDuotone,
    "light": Battery4IconLightDuotone,
    "regular": Battery4IconRegularDuotone,
    "thin": Battery4IconThinDuotone,
  },
  "jelly": {
    "duo-regular": Battery4IconDuoRegularJelly,
    "fill-regular": Battery4IconFillRegularJelly,
    "regular": Battery4IconRegularJelly,
  },
  "mosaic": {
    "solid": Battery4IconSolidMosaic,
  },
  "sharp": {
    "light": Battery4IconLightSharp,
    "regular": Battery4IconRegularSharp,
    "solid": Battery4IconSolidSharp,
    "thin": Battery4IconThinSharp,
  },
  "sharp-duotone": {
    "light": Battery4IconLightSharpDuotone,
    "regular": Battery4IconRegularSharpDuotone,
    "solid": Battery4IconSolidSharpDuotone,
    "thin": Battery4IconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": Battery4IconDuoSemiboldUtility,
    "fill-semibold": Battery4IconFillSemiboldUtility,
    "semibold": Battery4IconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": Battery4IconSemiboldWhiteboard,
  },
};

export const Battery4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
