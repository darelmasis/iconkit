import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserQuestionIconLight as UserQuestionIconLightClassic, UserQuestionIconRegular as UserQuestionIconRegularClassic, UserQuestionIconSolid as UserQuestionIconSolidClassic, UserQuestionIconThin as UserQuestionIconThinClassic } from "../static/classic/u.js";
import { UserQuestionIconDefault as UserQuestionIconDefaultDuotone, UserQuestionIconLight as UserQuestionIconLightDuotone, UserQuestionIconRegular as UserQuestionIconRegularDuotone, UserQuestionIconThin as UserQuestionIconThinDuotone } from "../static/duotone/u.js";
import { UserQuestionIconLight as UserQuestionIconLightSharp, UserQuestionIconRegular as UserQuestionIconRegularSharp, UserQuestionIconSolid as UserQuestionIconSolidSharp, UserQuestionIconThin as UserQuestionIconThinSharp } from "../static/sharp/u.js";
import { UserQuestionIconLight as UserQuestionIconLightSharpDuotone, UserQuestionIconRegular as UserQuestionIconRegularSharpDuotone, UserQuestionIconSolid as UserQuestionIconSolidSharpDuotone, UserQuestionIconThin as UserQuestionIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserQuestionIconLightClassic,
    "regular": UserQuestionIconRegularClassic,
    "solid": UserQuestionIconSolidClassic,
    "thin": UserQuestionIconThinClassic,
  },
  "duotone": {
    "default": UserQuestionIconDefaultDuotone,
    "light": UserQuestionIconLightDuotone,
    "regular": UserQuestionIconRegularDuotone,
    "thin": UserQuestionIconThinDuotone,
  },
  "sharp": {
    "light": UserQuestionIconLightSharp,
    "regular": UserQuestionIconRegularSharp,
    "solid": UserQuestionIconSolidSharp,
    "thin": UserQuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserQuestionIconLightSharpDuotone,
    "regular": UserQuestionIconRegularSharpDuotone,
    "solid": UserQuestionIconSolidSharpDuotone,
    "thin": UserQuestionIconThinSharpDuotone,
  },
};

export const UserQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
