import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ParagraphLeftIconLight as ParagraphLeftIconLightClassic, ParagraphLeftIconRegular as ParagraphLeftIconRegularClassic, ParagraphLeftIconSolid as ParagraphLeftIconSolidClassic, ParagraphLeftIconThin as ParagraphLeftIconThinClassic } from "../static/classic/p.js";
import { ParagraphLeftIconDefault as ParagraphLeftIconDefaultDuotone, ParagraphLeftIconLight as ParagraphLeftIconLightDuotone, ParagraphLeftIconRegular as ParagraphLeftIconRegularDuotone, ParagraphLeftIconThin as ParagraphLeftIconThinDuotone } from "../static/duotone/p.js";
import { ParagraphLeftIconLight as ParagraphLeftIconLightSharp, ParagraphLeftIconRegular as ParagraphLeftIconRegularSharp, ParagraphLeftIconSolid as ParagraphLeftIconSolidSharp, ParagraphLeftIconThin as ParagraphLeftIconThinSharp } from "../static/sharp/p.js";
import { ParagraphLeftIconLight as ParagraphLeftIconLightSharpDuotone, ParagraphLeftIconRegular as ParagraphLeftIconRegularSharpDuotone, ParagraphLeftIconSolid as ParagraphLeftIconSolidSharpDuotone, ParagraphLeftIconThin as ParagraphLeftIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ParagraphLeftIconLightClassic,
    "regular": ParagraphLeftIconRegularClassic,
    "solid": ParagraphLeftIconSolidClassic,
    "thin": ParagraphLeftIconThinClassic,
  },
  "duotone": {
    "default": ParagraphLeftIconDefaultDuotone,
    "light": ParagraphLeftIconLightDuotone,
    "regular": ParagraphLeftIconRegularDuotone,
    "thin": ParagraphLeftIconThinDuotone,
  },
  "sharp": {
    "light": ParagraphLeftIconLightSharp,
    "regular": ParagraphLeftIconRegularSharp,
    "solid": ParagraphLeftIconSolidSharp,
    "thin": ParagraphLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ParagraphLeftIconLightSharpDuotone,
    "regular": ParagraphLeftIconRegularSharpDuotone,
    "solid": ParagraphLeftIconSolidSharpDuotone,
    "thin": ParagraphLeftIconThinSharpDuotone,
  },
};

export const ParagraphLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
