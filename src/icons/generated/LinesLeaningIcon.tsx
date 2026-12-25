import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LinesLeaningIconLight as LinesLeaningIconLightClassic, LinesLeaningIconRegular as LinesLeaningIconRegularClassic, LinesLeaningIconSolid as LinesLeaningIconSolidClassic, LinesLeaningIconThin as LinesLeaningIconThinClassic } from "../static/classic/l.js";
import { LinesLeaningIconDefault as LinesLeaningIconDefaultDuotone, LinesLeaningIconLight as LinesLeaningIconLightDuotone, LinesLeaningIconRegular as LinesLeaningIconRegularDuotone, LinesLeaningIconThin as LinesLeaningIconThinDuotone } from "../static/duotone/l.js";
import { LinesLeaningIconLight as LinesLeaningIconLightSharp, LinesLeaningIconRegular as LinesLeaningIconRegularSharp, LinesLeaningIconSolid as LinesLeaningIconSolidSharp, LinesLeaningIconThin as LinesLeaningIconThinSharp } from "../static/sharp/l.js";
import { LinesLeaningIconLight as LinesLeaningIconLightSharpDuotone, LinesLeaningIconRegular as LinesLeaningIconRegularSharpDuotone, LinesLeaningIconSolid as LinesLeaningIconSolidSharpDuotone, LinesLeaningIconThin as LinesLeaningIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LinesLeaningIconLightClassic,
    "regular": LinesLeaningIconRegularClassic,
    "solid": LinesLeaningIconSolidClassic,
    "thin": LinesLeaningIconThinClassic,
  },
  "duotone": {
    "default": LinesLeaningIconDefaultDuotone,
    "light": LinesLeaningIconLightDuotone,
    "regular": LinesLeaningIconRegularDuotone,
    "thin": LinesLeaningIconThinDuotone,
  },
  "sharp": {
    "light": LinesLeaningIconLightSharp,
    "regular": LinesLeaningIconRegularSharp,
    "solid": LinesLeaningIconSolidSharp,
    "thin": LinesLeaningIconThinSharp,
  },
  "sharp-duotone": {
    "light": LinesLeaningIconLightSharpDuotone,
    "regular": LinesLeaningIconRegularSharpDuotone,
    "solid": LinesLeaningIconSolidSharpDuotone,
    "thin": LinesLeaningIconThinSharpDuotone,
  },
};

export const LinesLeaningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
