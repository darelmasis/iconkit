import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { QuestionSquareIconLight as QuestionSquareIconLightClassic, QuestionSquareIconRegular as QuestionSquareIconRegularClassic, QuestionSquareIconSolid as QuestionSquareIconSolidClassic, QuestionSquareIconThin as QuestionSquareIconThinClassic } from "../static/classic/q.js";
import { QuestionSquareIconDefault as QuestionSquareIconDefaultDuotone, QuestionSquareIconLight as QuestionSquareIconLightDuotone, QuestionSquareIconRegular as QuestionSquareIconRegularDuotone, QuestionSquareIconThin as QuestionSquareIconThinDuotone } from "../static/duotone/q.js";
import { QuestionSquareIconLight as QuestionSquareIconLightSharp, QuestionSquareIconRegular as QuestionSquareIconRegularSharp, QuestionSquareIconSolid as QuestionSquareIconSolidSharp, QuestionSquareIconThin as QuestionSquareIconThinSharp } from "../static/sharp/q.js";
import { QuestionSquareIconLight as QuestionSquareIconLightSharpDuotone, QuestionSquareIconRegular as QuestionSquareIconRegularSharpDuotone, QuestionSquareIconSolid as QuestionSquareIconSolidSharpDuotone, QuestionSquareIconThin as QuestionSquareIconThinSharpDuotone } from "../static/sharp-duotone/q.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": QuestionSquareIconLightClassic,
    "regular": QuestionSquareIconRegularClassic,
    "solid": QuestionSquareIconSolidClassic,
    "thin": QuestionSquareIconThinClassic,
  },
  "duotone": {
    "default": QuestionSquareIconDefaultDuotone,
    "light": QuestionSquareIconLightDuotone,
    "regular": QuestionSquareIconRegularDuotone,
    "thin": QuestionSquareIconThinDuotone,
  },
  "sharp": {
    "light": QuestionSquareIconLightSharp,
    "regular": QuestionSquareIconRegularSharp,
    "solid": QuestionSquareIconSolidSharp,
    "thin": QuestionSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": QuestionSquareIconLightSharpDuotone,
    "regular": QuestionSquareIconRegularSharpDuotone,
    "solid": QuestionSquareIconSolidSharpDuotone,
    "thin": QuestionSquareIconThinSharpDuotone,
  },
};

export const QuestionSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
