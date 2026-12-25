import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentsQuestionIconLight as CommentsQuestionIconLightClassic, CommentsQuestionIconRegular as CommentsQuestionIconRegularClassic, CommentsQuestionIconSolid as CommentsQuestionIconSolidClassic, CommentsQuestionIconThin as CommentsQuestionIconThinClassic } from "../static/classic/c.js";
import { CommentsQuestionIconDefault as CommentsQuestionIconDefaultDuotone, CommentsQuestionIconLight as CommentsQuestionIconLightDuotone, CommentsQuestionIconRegular as CommentsQuestionIconRegularDuotone, CommentsQuestionIconThin as CommentsQuestionIconThinDuotone } from "../static/duotone/c.js";
import { CommentsQuestionIconLight as CommentsQuestionIconLightSharp, CommentsQuestionIconRegular as CommentsQuestionIconRegularSharp, CommentsQuestionIconSolid as CommentsQuestionIconSolidSharp, CommentsQuestionIconThin as CommentsQuestionIconThinSharp } from "../static/sharp/c.js";
import { CommentsQuestionIconLight as CommentsQuestionIconLightSharpDuotone, CommentsQuestionIconRegular as CommentsQuestionIconRegularSharpDuotone, CommentsQuestionIconSolid as CommentsQuestionIconSolidSharpDuotone, CommentsQuestionIconThin as CommentsQuestionIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentsQuestionIconLightClassic,
    "regular": CommentsQuestionIconRegularClassic,
    "solid": CommentsQuestionIconSolidClassic,
    "thin": CommentsQuestionIconThinClassic,
  },
  "duotone": {
    "default": CommentsQuestionIconDefaultDuotone,
    "light": CommentsQuestionIconLightDuotone,
    "regular": CommentsQuestionIconRegularDuotone,
    "thin": CommentsQuestionIconThinDuotone,
  },
  "sharp": {
    "light": CommentsQuestionIconLightSharp,
    "regular": CommentsQuestionIconRegularSharp,
    "solid": CommentsQuestionIconSolidSharp,
    "thin": CommentsQuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentsQuestionIconLightSharpDuotone,
    "regular": CommentsQuestionIconRegularSharpDuotone,
    "solid": CommentsQuestionIconSolidSharpDuotone,
    "thin": CommentsQuestionIconThinSharpDuotone,
  },
};

export const CommentsQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
