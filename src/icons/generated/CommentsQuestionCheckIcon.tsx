import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentsQuestionCheckIconLight as CommentsQuestionCheckIconLightClassic, CommentsQuestionCheckIconRegular as CommentsQuestionCheckIconRegularClassic, CommentsQuestionCheckIconSolid as CommentsQuestionCheckIconSolidClassic, CommentsQuestionCheckIconThin as CommentsQuestionCheckIconThinClassic } from "../static/classic/c.js";
import { CommentsQuestionCheckIconDefault as CommentsQuestionCheckIconDefaultDuotone, CommentsQuestionCheckIconLight as CommentsQuestionCheckIconLightDuotone, CommentsQuestionCheckIconRegular as CommentsQuestionCheckIconRegularDuotone, CommentsQuestionCheckIconThin as CommentsQuestionCheckIconThinDuotone } from "../static/duotone/c.js";
import { CommentsQuestionCheckIconLight as CommentsQuestionCheckIconLightSharp, CommentsQuestionCheckIconRegular as CommentsQuestionCheckIconRegularSharp, CommentsQuestionCheckIconSolid as CommentsQuestionCheckIconSolidSharp, CommentsQuestionCheckIconThin as CommentsQuestionCheckIconThinSharp } from "../static/sharp/c.js";
import { CommentsQuestionCheckIconLight as CommentsQuestionCheckIconLightSharpDuotone, CommentsQuestionCheckIconRegular as CommentsQuestionCheckIconRegularSharpDuotone, CommentsQuestionCheckIconSolid as CommentsQuestionCheckIconSolidSharpDuotone, CommentsQuestionCheckIconThin as CommentsQuestionCheckIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentsQuestionCheckIconLightClassic,
    "regular": CommentsQuestionCheckIconRegularClassic,
    "solid": CommentsQuestionCheckIconSolidClassic,
    "thin": CommentsQuestionCheckIconThinClassic,
  },
  "duotone": {
    "default": CommentsQuestionCheckIconDefaultDuotone,
    "light": CommentsQuestionCheckIconLightDuotone,
    "regular": CommentsQuestionCheckIconRegularDuotone,
    "thin": CommentsQuestionCheckIconThinDuotone,
  },
  "sharp": {
    "light": CommentsQuestionCheckIconLightSharp,
    "regular": CommentsQuestionCheckIconRegularSharp,
    "solid": CommentsQuestionCheckIconSolidSharp,
    "thin": CommentsQuestionCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentsQuestionCheckIconLightSharpDuotone,
    "regular": CommentsQuestionCheckIconRegularSharpDuotone,
    "solid": CommentsQuestionCheckIconSolidSharpDuotone,
    "thin": CommentsQuestionCheckIconThinSharpDuotone,
  },
};

export const CommentsQuestionCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
