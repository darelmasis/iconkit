import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleUserCircleQuestionIconLight as CircleUserCircleQuestionIconLightClassic, CircleUserCircleQuestionIconRegular as CircleUserCircleQuestionIconRegularClassic, CircleUserCircleQuestionIconSolid as CircleUserCircleQuestionIconSolidClassic, CircleUserCircleQuestionIconThin as CircleUserCircleQuestionIconThinClassic } from "../static/classic/c.js";
import { CircleUserCircleQuestionIconDefault as CircleUserCircleQuestionIconDefaultDuotone, CircleUserCircleQuestionIconLight as CircleUserCircleQuestionIconLightDuotone, CircleUserCircleQuestionIconRegular as CircleUserCircleQuestionIconRegularDuotone, CircleUserCircleQuestionIconThin as CircleUserCircleQuestionIconThinDuotone } from "../static/duotone/c.js";
import { CircleUserCircleQuestionIconLight as CircleUserCircleQuestionIconLightSharp, CircleUserCircleQuestionIconRegular as CircleUserCircleQuestionIconRegularSharp, CircleUserCircleQuestionIconSolid as CircleUserCircleQuestionIconSolidSharp, CircleUserCircleQuestionIconThin as CircleUserCircleQuestionIconThinSharp } from "../static/sharp/c.js";
import { CircleUserCircleQuestionIconLight as CircleUserCircleQuestionIconLightSharpDuotone, CircleUserCircleQuestionIconRegular as CircleUserCircleQuestionIconRegularSharpDuotone, CircleUserCircleQuestionIconSolid as CircleUserCircleQuestionIconSolidSharpDuotone, CircleUserCircleQuestionIconThin as CircleUserCircleQuestionIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleUserCircleQuestionIconLightClassic,
    "regular": CircleUserCircleQuestionIconRegularClassic,
    "solid": CircleUserCircleQuestionIconSolidClassic,
    "thin": CircleUserCircleQuestionIconThinClassic,
  },
  "duotone": {
    "default": CircleUserCircleQuestionIconDefaultDuotone,
    "light": CircleUserCircleQuestionIconLightDuotone,
    "regular": CircleUserCircleQuestionIconRegularDuotone,
    "thin": CircleUserCircleQuestionIconThinDuotone,
  },
  "sharp": {
    "light": CircleUserCircleQuestionIconLightSharp,
    "regular": CircleUserCircleQuestionIconRegularSharp,
    "solid": CircleUserCircleQuestionIconSolidSharp,
    "thin": CircleUserCircleQuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleUserCircleQuestionIconLightSharpDuotone,
    "regular": CircleUserCircleQuestionIconRegularSharpDuotone,
    "solid": CircleUserCircleQuestionIconSolidSharpDuotone,
    "thin": CircleUserCircleQuestionIconThinSharpDuotone,
  },
};

export const CircleUserCircleQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
