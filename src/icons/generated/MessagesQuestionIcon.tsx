import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MessagesQuestionIconLight as MessagesQuestionIconLightClassic, MessagesQuestionIconRegular as MessagesQuestionIconRegularClassic, MessagesQuestionIconSolid as MessagesQuestionIconSolidClassic, MessagesQuestionIconThin as MessagesQuestionIconThinClassic } from "../static/classic/m.js";
import { MessagesQuestionIconDefault as MessagesQuestionIconDefaultDuotone, MessagesQuestionIconLight as MessagesQuestionIconLightDuotone, MessagesQuestionIconRegular as MessagesQuestionIconRegularDuotone, MessagesQuestionIconThin as MessagesQuestionIconThinDuotone } from "../static/duotone/m.js";
import { MessagesQuestionIconLight as MessagesQuestionIconLightSharp, MessagesQuestionIconRegular as MessagesQuestionIconRegularSharp, MessagesQuestionIconSolid as MessagesQuestionIconSolidSharp, MessagesQuestionIconThin as MessagesQuestionIconThinSharp } from "../static/sharp/m.js";
import { MessagesQuestionIconLight as MessagesQuestionIconLightSharpDuotone, MessagesQuestionIconRegular as MessagesQuestionIconRegularSharpDuotone, MessagesQuestionIconSolid as MessagesQuestionIconSolidSharpDuotone, MessagesQuestionIconThin as MessagesQuestionIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MessagesQuestionIconLightClassic,
    "regular": MessagesQuestionIconRegularClassic,
    "solid": MessagesQuestionIconSolidClassic,
    "thin": MessagesQuestionIconThinClassic,
  },
  "duotone": {
    "default": MessagesQuestionIconDefaultDuotone,
    "light": MessagesQuestionIconLightDuotone,
    "regular": MessagesQuestionIconRegularDuotone,
    "thin": MessagesQuestionIconThinDuotone,
  },
  "sharp": {
    "light": MessagesQuestionIconLightSharp,
    "regular": MessagesQuestionIconRegularSharp,
    "solid": MessagesQuestionIconSolidSharp,
    "thin": MessagesQuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": MessagesQuestionIconLightSharpDuotone,
    "regular": MessagesQuestionIconRegularSharpDuotone,
    "solid": MessagesQuestionIconSolidSharpDuotone,
    "thin": MessagesQuestionIconThinSharpDuotone,
  },
};

export const MessagesQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
