import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentQuestionIconLight as CommentQuestionIconLightClassic, CommentQuestionIconRegular as CommentQuestionIconRegularClassic, CommentQuestionIconSolid as CommentQuestionIconSolidClassic, CommentQuestionIconThin as CommentQuestionIconThinClassic } from "../static/classic/c.js";
import { CommentQuestionIconDefault as CommentQuestionIconDefaultDuotone, CommentQuestionIconLight as CommentQuestionIconLightDuotone, CommentQuestionIconRegular as CommentQuestionIconRegularDuotone, CommentQuestionIconThin as CommentQuestionIconThinDuotone } from "../static/duotone/c.js";
import { CommentQuestionIconLight as CommentQuestionIconLightSharp, CommentQuestionIconRegular as CommentQuestionIconRegularSharp, CommentQuestionIconSolid as CommentQuestionIconSolidSharp, CommentQuestionIconThin as CommentQuestionIconThinSharp } from "../static/sharp/c.js";
import { CommentQuestionIconLight as CommentQuestionIconLightSharpDuotone, CommentQuestionIconRegular as CommentQuestionIconRegularSharpDuotone, CommentQuestionIconSolid as CommentQuestionIconSolidSharpDuotone, CommentQuestionIconThin as CommentQuestionIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CommentQuestionIconSolid as CommentQuestionIconSolidVellum } from "../static/vellum/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentQuestionIconLightClassic,
    "regular": CommentQuestionIconRegularClassic,
    "solid": CommentQuestionIconSolidClassic,
    "thin": CommentQuestionIconThinClassic,
  },
  "duotone": {
    "default": CommentQuestionIconDefaultDuotone,
    "light": CommentQuestionIconLightDuotone,
    "regular": CommentQuestionIconRegularDuotone,
    "thin": CommentQuestionIconThinDuotone,
  },
  "sharp": {
    "light": CommentQuestionIconLightSharp,
    "regular": CommentQuestionIconRegularSharp,
    "solid": CommentQuestionIconSolidSharp,
    "thin": CommentQuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentQuestionIconLightSharpDuotone,
    "regular": CommentQuestionIconRegularSharpDuotone,
    "solid": CommentQuestionIconSolidSharpDuotone,
    "thin": CommentQuestionIconThinSharpDuotone,
  },
  "vellum": {
    "solid": CommentQuestionIconSolidVellum,
  },
};

export const CommentQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
