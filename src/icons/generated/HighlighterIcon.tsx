import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HighlighterIconLight as HighlighterIconLightClassic, HighlighterIconRegular as HighlighterIconRegularClassic, HighlighterIconSolid as HighlighterIconSolidClassic, HighlighterIconThin as HighlighterIconThinClassic } from "../static/classic/h.js";
import { HighlighterIconDefault as HighlighterIconDefaultDuotone, HighlighterIconLight as HighlighterIconLightDuotone, HighlighterIconRegular as HighlighterIconRegularDuotone, HighlighterIconThin as HighlighterIconThinDuotone } from "../static/duotone/h.js";
import { HighlighterIconLight as HighlighterIconLightSharp, HighlighterIconRegular as HighlighterIconRegularSharp, HighlighterIconSolid as HighlighterIconSolidSharp, HighlighterIconThin as HighlighterIconThinSharp } from "../static/sharp/h.js";
import { HighlighterIconLight as HighlighterIconLightSharpDuotone, HighlighterIconRegular as HighlighterIconRegularSharpDuotone, HighlighterIconSolid as HighlighterIconSolidSharpDuotone, HighlighterIconThin as HighlighterIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HighlighterIconLightClassic,
    "regular": HighlighterIconRegularClassic,
    "solid": HighlighterIconSolidClassic,
    "thin": HighlighterIconThinClassic,
  },
  "duotone": {
    "default": HighlighterIconDefaultDuotone,
    "light": HighlighterIconLightDuotone,
    "regular": HighlighterIconRegularDuotone,
    "thin": HighlighterIconThinDuotone,
  },
  "sharp": {
    "light": HighlighterIconLightSharp,
    "regular": HighlighterIconRegularSharp,
    "solid": HighlighterIconSolidSharp,
    "thin": HighlighterIconThinSharp,
  },
  "sharp-duotone": {
    "light": HighlighterIconLightSharpDuotone,
    "regular": HighlighterIconRegularSharpDuotone,
    "solid": HighlighterIconSolidSharpDuotone,
    "thin": HighlighterIconThinSharpDuotone,
  },
};

export const HighlighterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
