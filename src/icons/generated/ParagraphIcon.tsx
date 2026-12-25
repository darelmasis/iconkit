import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ParagraphIconLight as ParagraphIconLightClassic, ParagraphIconRegular as ParagraphIconRegularClassic, ParagraphIconSolid as ParagraphIconSolidClassic, ParagraphIconThin as ParagraphIconThinClassic } from "../static/classic/p.js";
import { ParagraphIconDefault as ParagraphIconDefaultDuotone, ParagraphIconLight as ParagraphIconLightDuotone, ParagraphIconRegular as ParagraphIconRegularDuotone, ParagraphIconThin as ParagraphIconThinDuotone } from "../static/duotone/p.js";
import { ParagraphIconLight as ParagraphIconLightSharp, ParagraphIconRegular as ParagraphIconRegularSharp, ParagraphIconSolid as ParagraphIconSolidSharp, ParagraphIconThin as ParagraphIconThinSharp } from "../static/sharp/p.js";
import { ParagraphIconLight as ParagraphIconLightSharpDuotone, ParagraphIconRegular as ParagraphIconRegularSharpDuotone, ParagraphIconSolid as ParagraphIconSolidSharpDuotone, ParagraphIconThin as ParagraphIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ParagraphIconLightClassic,
    "regular": ParagraphIconRegularClassic,
    "solid": ParagraphIconSolidClassic,
    "thin": ParagraphIconThinClassic,
  },
  "duotone": {
    "default": ParagraphIconDefaultDuotone,
    "light": ParagraphIconLightDuotone,
    "regular": ParagraphIconRegularDuotone,
    "thin": ParagraphIconThinDuotone,
  },
  "sharp": {
    "light": ParagraphIconLightSharp,
    "regular": ParagraphIconRegularSharp,
    "solid": ParagraphIconSolidSharp,
    "thin": ParagraphIconThinSharp,
  },
  "sharp-duotone": {
    "light": ParagraphIconLightSharpDuotone,
    "regular": ParagraphIconRegularSharpDuotone,
    "solid": ParagraphIconSolidSharpDuotone,
    "thin": ParagraphIconThinSharpDuotone,
  },
};

export const ParagraphIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
