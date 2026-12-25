import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClipboardQuestionIconLight as ClipboardQuestionIconLightClassic, ClipboardQuestionIconRegular as ClipboardQuestionIconRegularClassic, ClipboardQuestionIconSolid as ClipboardQuestionIconSolidClassic, ClipboardQuestionIconThin as ClipboardQuestionIconThinClassic } from "../static/classic/c.js";
import { ClipboardQuestionIconDefault as ClipboardQuestionIconDefaultDuotone, ClipboardQuestionIconLight as ClipboardQuestionIconLightDuotone, ClipboardQuestionIconRegular as ClipboardQuestionIconRegularDuotone, ClipboardQuestionIconThin as ClipboardQuestionIconThinDuotone } from "../static/duotone/c.js";
import { ClipboardQuestionIconLight as ClipboardQuestionIconLightSharp, ClipboardQuestionIconRegular as ClipboardQuestionIconRegularSharp, ClipboardQuestionIconSolid as ClipboardQuestionIconSolidSharp, ClipboardQuestionIconThin as ClipboardQuestionIconThinSharp } from "../static/sharp/c.js";
import { ClipboardQuestionIconLight as ClipboardQuestionIconLightSharpDuotone, ClipboardQuestionIconRegular as ClipboardQuestionIconRegularSharpDuotone, ClipboardQuestionIconSolid as ClipboardQuestionIconSolidSharpDuotone, ClipboardQuestionIconThin as ClipboardQuestionIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClipboardQuestionIconLightClassic,
    "regular": ClipboardQuestionIconRegularClassic,
    "solid": ClipboardQuestionIconSolidClassic,
    "thin": ClipboardQuestionIconThinClassic,
  },
  "duotone": {
    "default": ClipboardQuestionIconDefaultDuotone,
    "light": ClipboardQuestionIconLightDuotone,
    "regular": ClipboardQuestionIconRegularDuotone,
    "thin": ClipboardQuestionIconThinDuotone,
  },
  "sharp": {
    "light": ClipboardQuestionIconLightSharp,
    "regular": ClipboardQuestionIconRegularSharp,
    "solid": ClipboardQuestionIconSolidSharp,
    "thin": ClipboardQuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClipboardQuestionIconLightSharpDuotone,
    "regular": ClipboardQuestionIconRegularSharpDuotone,
    "solid": ClipboardQuestionIconSolidSharpDuotone,
    "thin": ClipboardQuestionIconThinSharpDuotone,
  },
};

export const ClipboardQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
