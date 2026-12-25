import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudQuestionIconLight as CloudQuestionIconLightClassic, CloudQuestionIconRegular as CloudQuestionIconRegularClassic, CloudQuestionIconSolid as CloudQuestionIconSolidClassic, CloudQuestionIconThin as CloudQuestionIconThinClassic } from "../static/classic/c.js";
import { CloudQuestionIconDefault as CloudQuestionIconDefaultDuotone, CloudQuestionIconLight as CloudQuestionIconLightDuotone, CloudQuestionIconRegular as CloudQuestionIconRegularDuotone, CloudQuestionIconThin as CloudQuestionIconThinDuotone } from "../static/duotone/c.js";
import { CloudQuestionIconLight as CloudQuestionIconLightSharp, CloudQuestionIconRegular as CloudQuestionIconRegularSharp, CloudQuestionIconSolid as CloudQuestionIconSolidSharp, CloudQuestionIconThin as CloudQuestionIconThinSharp } from "../static/sharp/c.js";
import { CloudQuestionIconLight as CloudQuestionIconLightSharpDuotone, CloudQuestionIconRegular as CloudQuestionIconRegularSharpDuotone, CloudQuestionIconSolid as CloudQuestionIconSolidSharpDuotone, CloudQuestionIconThin as CloudQuestionIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudQuestionIconLightClassic,
    "regular": CloudQuestionIconRegularClassic,
    "solid": CloudQuestionIconSolidClassic,
    "thin": CloudQuestionIconThinClassic,
  },
  "duotone": {
    "default": CloudQuestionIconDefaultDuotone,
    "light": CloudQuestionIconLightDuotone,
    "regular": CloudQuestionIconRegularDuotone,
    "thin": CloudQuestionIconThinDuotone,
  },
  "sharp": {
    "light": CloudQuestionIconLightSharp,
    "regular": CloudQuestionIconRegularSharp,
    "solid": CloudQuestionIconSolidSharp,
    "thin": CloudQuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudQuestionIconLightSharpDuotone,
    "regular": CloudQuestionIconRegularSharpDuotone,
    "solid": CloudQuestionIconSolidSharpDuotone,
    "thin": CloudQuestionIconThinSharpDuotone,
  },
};

export const CloudQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
