import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Battery2IconLight as Battery2IconLightClassic, Battery2IconRegular as Battery2IconRegularClassic, Battery2IconSolid as Battery2IconSolidClassic, Battery2IconThin as Battery2IconThinClassic } from "../static/classic/b.js";
import { Battery2IconDefault as Battery2IconDefaultDuotone, Battery2IconLight as Battery2IconLightDuotone, Battery2IconRegular as Battery2IconRegularDuotone, Battery2IconThin as Battery2IconThinDuotone } from "../static/duotone/b.js";
import { Battery2IconSolid as Battery2IconSolidMosaic } from "../static/mosaic/b.js";
import { Battery2IconLight as Battery2IconLightSharp, Battery2IconRegular as Battery2IconRegularSharp, Battery2IconSolid as Battery2IconSolidSharp, Battery2IconThin as Battery2IconThinSharp } from "../static/sharp/b.js";
import { Battery2IconLight as Battery2IconLightSharpDuotone, Battery2IconRegular as Battery2IconRegularSharpDuotone, Battery2IconSolid as Battery2IconSolidSharpDuotone, Battery2IconThin as Battery2IconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { Battery2IconDuoSemibold as Battery2IconDuoSemiboldUtility, Battery2IconFillSemibold as Battery2IconFillSemiboldUtility, Battery2IconSemibold as Battery2IconSemiboldUtility } from "../static/utility/b.js";
import { Battery2IconSemibold as Battery2IconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Battery2IconLightClassic,
    "regular": Battery2IconRegularClassic,
    "solid": Battery2IconSolidClassic,
    "thin": Battery2IconThinClassic,
  },
  "duotone": {
    "default": Battery2IconDefaultDuotone,
    "light": Battery2IconLightDuotone,
    "regular": Battery2IconRegularDuotone,
    "thin": Battery2IconThinDuotone,
  },
  "mosaic": {
    "solid": Battery2IconSolidMosaic,
  },
  "sharp": {
    "light": Battery2IconLightSharp,
    "regular": Battery2IconRegularSharp,
    "solid": Battery2IconSolidSharp,
    "thin": Battery2IconThinSharp,
  },
  "sharp-duotone": {
    "light": Battery2IconLightSharpDuotone,
    "regular": Battery2IconRegularSharpDuotone,
    "solid": Battery2IconSolidSharpDuotone,
    "thin": Battery2IconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": Battery2IconDuoSemiboldUtility,
    "fill-semibold": Battery2IconFillSemiboldUtility,
    "semibold": Battery2IconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": Battery2IconSemiboldWhiteboard,
  },
};

export const Battery2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
