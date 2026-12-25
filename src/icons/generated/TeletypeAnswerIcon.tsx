import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TeletypeAnswerIconLight as TeletypeAnswerIconLightClassic, TeletypeAnswerIconRegular as TeletypeAnswerIconRegularClassic, TeletypeAnswerIconSolid as TeletypeAnswerIconSolidClassic, TeletypeAnswerIconThin as TeletypeAnswerIconThinClassic } from "../static/classic/t.js";
import { TeletypeAnswerIconDefault as TeletypeAnswerIconDefaultDuotone, TeletypeAnswerIconLight as TeletypeAnswerIconLightDuotone, TeletypeAnswerIconRegular as TeletypeAnswerIconRegularDuotone, TeletypeAnswerIconThin as TeletypeAnswerIconThinDuotone } from "../static/duotone/t.js";
import { TeletypeAnswerIconLight as TeletypeAnswerIconLightSharp, TeletypeAnswerIconRegular as TeletypeAnswerIconRegularSharp, TeletypeAnswerIconSolid as TeletypeAnswerIconSolidSharp, TeletypeAnswerIconThin as TeletypeAnswerIconThinSharp } from "../static/sharp/t.js";
import { TeletypeAnswerIconLight as TeletypeAnswerIconLightSharpDuotone, TeletypeAnswerIconRegular as TeletypeAnswerIconRegularSharpDuotone, TeletypeAnswerIconSolid as TeletypeAnswerIconSolidSharpDuotone, TeletypeAnswerIconThin as TeletypeAnswerIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TeletypeAnswerIconLightClassic,
    "regular": TeletypeAnswerIconRegularClassic,
    "solid": TeletypeAnswerIconSolidClassic,
    "thin": TeletypeAnswerIconThinClassic,
  },
  "duotone": {
    "default": TeletypeAnswerIconDefaultDuotone,
    "light": TeletypeAnswerIconLightDuotone,
    "regular": TeletypeAnswerIconRegularDuotone,
    "thin": TeletypeAnswerIconThinDuotone,
  },
  "sharp": {
    "light": TeletypeAnswerIconLightSharp,
    "regular": TeletypeAnswerIconRegularSharp,
    "solid": TeletypeAnswerIconSolidSharp,
    "thin": TeletypeAnswerIconThinSharp,
  },
  "sharp-duotone": {
    "light": TeletypeAnswerIconLightSharpDuotone,
    "regular": TeletypeAnswerIconRegularSharpDuotone,
    "solid": TeletypeAnswerIconSolidSharpDuotone,
    "thin": TeletypeAnswerIconThinSharpDuotone,
  },
};

export const TeletypeAnswerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
