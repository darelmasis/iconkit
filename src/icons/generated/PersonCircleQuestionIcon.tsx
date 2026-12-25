import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonCircleQuestionIconLight as PersonCircleQuestionIconLightClassic, PersonCircleQuestionIconRegular as PersonCircleQuestionIconRegularClassic, PersonCircleQuestionIconSolid as PersonCircleQuestionIconSolidClassic, PersonCircleQuestionIconThin as PersonCircleQuestionIconThinClassic } from "../static/classic/p.js";
import { PersonCircleQuestionIconDefault as PersonCircleQuestionIconDefaultDuotone, PersonCircleQuestionIconLight as PersonCircleQuestionIconLightDuotone, PersonCircleQuestionIconRegular as PersonCircleQuestionIconRegularDuotone, PersonCircleQuestionIconThin as PersonCircleQuestionIconThinDuotone } from "../static/duotone/p.js";
import { PersonCircleQuestionIconLight as PersonCircleQuestionIconLightSharp, PersonCircleQuestionIconRegular as PersonCircleQuestionIconRegularSharp, PersonCircleQuestionIconSolid as PersonCircleQuestionIconSolidSharp, PersonCircleQuestionIconThin as PersonCircleQuestionIconThinSharp } from "../static/sharp/p.js";
import { PersonCircleQuestionIconLight as PersonCircleQuestionIconLightSharpDuotone, PersonCircleQuestionIconRegular as PersonCircleQuestionIconRegularSharpDuotone, PersonCircleQuestionIconSolid as PersonCircleQuestionIconSolidSharpDuotone, PersonCircleQuestionIconThin as PersonCircleQuestionIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonCircleQuestionIconLightClassic,
    "regular": PersonCircleQuestionIconRegularClassic,
    "solid": PersonCircleQuestionIconSolidClassic,
    "thin": PersonCircleQuestionIconThinClassic,
  },
  "duotone": {
    "default": PersonCircleQuestionIconDefaultDuotone,
    "light": PersonCircleQuestionIconLightDuotone,
    "regular": PersonCircleQuestionIconRegularDuotone,
    "thin": PersonCircleQuestionIconThinDuotone,
  },
  "sharp": {
    "light": PersonCircleQuestionIconLightSharp,
    "regular": PersonCircleQuestionIconRegularSharp,
    "solid": PersonCircleQuestionIconSolidSharp,
    "thin": PersonCircleQuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonCircleQuestionIconLightSharpDuotone,
    "regular": PersonCircleQuestionIconRegularSharpDuotone,
    "solid": PersonCircleQuestionIconSolidSharpDuotone,
    "thin": PersonCircleQuestionIconThinSharpDuotone,
  },
};

export const PersonCircleQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
