import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HighlighterLineIconLight as HighlighterLineIconLightClassic, HighlighterLineIconRegular as HighlighterLineIconRegularClassic, HighlighterLineIconSolid as HighlighterLineIconSolidClassic, HighlighterLineIconThin as HighlighterLineIconThinClassic } from "../static/classic/h.js";
import { HighlighterLineIconDefault as HighlighterLineIconDefaultDuotone, HighlighterLineIconLight as HighlighterLineIconLightDuotone, HighlighterLineIconRegular as HighlighterLineIconRegularDuotone, HighlighterLineIconThin as HighlighterLineIconThinDuotone } from "../static/duotone/h.js";
import { HighlighterLineIconLight as HighlighterLineIconLightSharp, HighlighterLineIconRegular as HighlighterLineIconRegularSharp, HighlighterLineIconSolid as HighlighterLineIconSolidSharp, HighlighterLineIconThin as HighlighterLineIconThinSharp } from "../static/sharp/h.js";
import { HighlighterLineIconLight as HighlighterLineIconLightSharpDuotone, HighlighterLineIconRegular as HighlighterLineIconRegularSharpDuotone, HighlighterLineIconSolid as HighlighterLineIconSolidSharpDuotone, HighlighterLineIconThin as HighlighterLineIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HighlighterLineIconLightClassic,
    "regular": HighlighterLineIconRegularClassic,
    "solid": HighlighterLineIconSolidClassic,
    "thin": HighlighterLineIconThinClassic,
  },
  "duotone": {
    "default": HighlighterLineIconDefaultDuotone,
    "light": HighlighterLineIconLightDuotone,
    "regular": HighlighterLineIconRegularDuotone,
    "thin": HighlighterLineIconThinDuotone,
  },
  "sharp": {
    "light": HighlighterLineIconLightSharp,
    "regular": HighlighterLineIconRegularSharp,
    "solid": HighlighterLineIconSolidSharp,
    "thin": HighlighterLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": HighlighterLineIconLightSharpDuotone,
    "regular": HighlighterLineIconRegularSharpDuotone,
    "solid": HighlighterLineIconSolidSharpDuotone,
    "thin": HighlighterLineIconThinSharpDuotone,
  },
};

export const HighlighterLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
