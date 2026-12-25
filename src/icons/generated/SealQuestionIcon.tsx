import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SealQuestionIconLight as SealQuestionIconLightClassic, SealQuestionIconRegular as SealQuestionIconRegularClassic, SealQuestionIconSolid as SealQuestionIconSolidClassic, SealQuestionIconThin as SealQuestionIconThinClassic } from "../static/classic/s.js";
import { SealQuestionIconDefault as SealQuestionIconDefaultDuotone, SealQuestionIconLight as SealQuestionIconLightDuotone, SealQuestionIconRegular as SealQuestionIconRegularDuotone, SealQuestionIconThin as SealQuestionIconThinDuotone } from "../static/duotone/s.js";
import { SealQuestionIconLight as SealQuestionIconLightSharp, SealQuestionIconRegular as SealQuestionIconRegularSharp, SealQuestionIconSolid as SealQuestionIconSolidSharp, SealQuestionIconThin as SealQuestionIconThinSharp } from "../static/sharp/s.js";
import { SealQuestionIconLight as SealQuestionIconLightSharpDuotone, SealQuestionIconRegular as SealQuestionIconRegularSharpDuotone, SealQuestionIconSolid as SealQuestionIconSolidSharpDuotone, SealQuestionIconThin as SealQuestionIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SealQuestionIconLightClassic,
    "regular": SealQuestionIconRegularClassic,
    "solid": SealQuestionIconSolidClassic,
    "thin": SealQuestionIconThinClassic,
  },
  "duotone": {
    "default": SealQuestionIconDefaultDuotone,
    "light": SealQuestionIconLightDuotone,
    "regular": SealQuestionIconRegularDuotone,
    "thin": SealQuestionIconThinDuotone,
  },
  "sharp": {
    "light": SealQuestionIconLightSharp,
    "regular": SealQuestionIconRegularSharp,
    "solid": SealQuestionIconSolidSharp,
    "thin": SealQuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": SealQuestionIconLightSharpDuotone,
    "regular": SealQuestionIconRegularSharpDuotone,
    "solid": SealQuestionIconSolidSharpDuotone,
    "thin": SealQuestionIconThinSharpDuotone,
  },
};

export const SealQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
