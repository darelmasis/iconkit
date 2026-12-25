import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileCircleQuestionIconLight as FileCircleQuestionIconLightClassic, FileCircleQuestionIconRegular as FileCircleQuestionIconRegularClassic, FileCircleQuestionIconSolid as FileCircleQuestionIconSolidClassic, FileCircleQuestionIconThin as FileCircleQuestionIconThinClassic } from "../static/classic/f.js";
import { FileCircleQuestionIconDefault as FileCircleQuestionIconDefaultDuotone, FileCircleQuestionIconLight as FileCircleQuestionIconLightDuotone, FileCircleQuestionIconRegular as FileCircleQuestionIconRegularDuotone, FileCircleQuestionIconThin as FileCircleQuestionIconThinDuotone } from "../static/duotone/f.js";
import { FileCircleQuestionIconLight as FileCircleQuestionIconLightSharp, FileCircleQuestionIconRegular as FileCircleQuestionIconRegularSharp, FileCircleQuestionIconSolid as FileCircleQuestionIconSolidSharp, FileCircleQuestionIconThin as FileCircleQuestionIconThinSharp } from "../static/sharp/f.js";
import { FileCircleQuestionIconLight as FileCircleQuestionIconLightSharpDuotone, FileCircleQuestionIconRegular as FileCircleQuestionIconRegularSharpDuotone, FileCircleQuestionIconSolid as FileCircleQuestionIconSolidSharpDuotone, FileCircleQuestionIconThin as FileCircleQuestionIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileCircleQuestionIconLightClassic,
    "regular": FileCircleQuestionIconRegularClassic,
    "solid": FileCircleQuestionIconSolidClassic,
    "thin": FileCircleQuestionIconThinClassic,
  },
  "duotone": {
    "default": FileCircleQuestionIconDefaultDuotone,
    "light": FileCircleQuestionIconLightDuotone,
    "regular": FileCircleQuestionIconRegularDuotone,
    "thin": FileCircleQuestionIconThinDuotone,
  },
  "sharp": {
    "light": FileCircleQuestionIconLightSharp,
    "regular": FileCircleQuestionIconRegularSharp,
    "solid": FileCircleQuestionIconSolidSharp,
    "thin": FileCircleQuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileCircleQuestionIconLightSharpDuotone,
    "regular": FileCircleQuestionIconRegularSharpDuotone,
    "solid": FileCircleQuestionIconSolidSharpDuotone,
    "thin": FileCircleQuestionIconThinSharpDuotone,
  },
};

export const FileCircleQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
